import dotenv from "dotenv";
import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();
const port = Number(process.env.BACKEND_PORT || 3001);
const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/trips/generate", async (req, res) => {
  const { location, noOfDays, budget, traveler } = req.body ?? {};
  const days = Number(noOfDays);

  if (
    typeof location !== "string" ||
    !location.trim() ||
    !Number.isInteger(days) ||
    days < 1 ||
    days > 10 ||
    typeof budget !== "string" ||
    typeof traveler !== "string"
  ) {
    return res.status(400).json({ error: "Provide a destination, 1-10 days, a budget, and a traveler type." });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ error: "Trip generation is not configured. Set GEMINI_API_KEY in .env.local." });
  }

  const prompt = `Create a realistic ${days}-day travel plan for ${location.trim()} for ${traveler}, with a ${budget} budget.
Return only valid JSON with exactly these top-level properties:
{
  "hotels": [{"hotelName": "string", "hotelAddress": "string", "price": "string", "rating": number, "description": "string"}],
  "itinerary": [{"day": number, "plan": [{"placeName": "string", "placeDetails": "string", "bestTime": "string", "ticketPricing": "string", "rating": number}] }]
}
Include a few hotel options and a useful plan for every day (days 1 through ${days}). Do not include markdown or properties outside this structure.`;

  try {
    const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = client.getGenerativeModel({
      model: modelName,
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: 8192,
      },
    });
    const result = await model.generateContent(prompt);
    const trip = JSON.parse(result.response.text());

    if (
      !trip ||
      typeof trip !== "object" ||
      Array.isArray(trip) ||
      !Array.isArray(trip.hotels) ||
      !Array.isArray(trip.itinerary)
    ) {
      return res.status(502).json({ error: "The AI returned an incomplete trip. Please try again." });
    }

    return res.json(trip);
  } catch (error) {
    const message = String(error.message || error);
    const providerStatus = error.status || error.response?.status;
    console.error("Trip generation failed:", {
      status: providerStatus || null,
      message: process.env.GEMINI_API_KEY
        ? message.replace(process.env.GEMINI_API_KEY, "[redacted]")
        : message,
    });

    if (/API_KEY_INVALID|API key not valid/i.test(message)) {
      return res.status(503).json({
        error: "Gemini rejected GEMINI_API_KEY. Replace it in .env.local with a valid Google AI Studio key, then restart the dev server.",
      });
    }
    if (providerStatus === 429) {
      return res.status(503).json({
        error: "Gemini quota or rate limit reached. Check the API key's quota and try again later.",
      });
    }
    if (providerStatus === 404) {
      return res.status(503).json({
        error: "The configured Gemini model is unavailable. Check GEMINI_MODEL in .env.local.",
      });
    }
    if (error instanceof SyntaxError) {
      return res.status(502).json({
        error: "Gemini returned an invalid trip response. Please try again.",
      });
    }

    const safeMessage = process.env.GEMINI_API_KEY
      ? message.replace(process.env.GEMINI_API_KEY, "[redacted]")
      : message;
    return res.status(502).json({
      error: `Trip generation failed${providerStatus ? ` (${providerStatus})` : ""}: ${safeMessage.slice(0, 300)}`,
    });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
