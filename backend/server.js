import dotenv from "dotenv";
import express from "express";
import { generateTripPlan, TripGenerationError } from "./tripGenerator.js";

dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();
const port = Number(process.env.PORT || process.env.BACKEND_PORT || 3001);
const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/trips/generate", async (req, res) => {
  try {
    const trip = await generateTripPlan(req.body, {
      apiKey: process.env.GEMINI_API_KEY,
      modelName,
    });
    return res.json(trip);
  } catch (error) {
    if (error instanceof TripGenerationError) {
      return res.status(error.status).json({ error: error.message });
    }
    console.error("Unexpected trip generation error:", error);
    return res.status(500).json({ error: "Trip generation failed unexpectedly." });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
