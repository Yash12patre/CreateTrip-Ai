import { GoogleGenerativeAI } from "@google/generative-ai";

export class TripGenerationError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function generateTripPlan(input, { apiKey, modelName }) {
  const { location, noOfDays, budget, traveler } = input ?? {};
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
    throw new TripGenerationError(
      "Provide a destination, 1-10 days, a budget, and a traveler type.",
      400
    );
  }

  if (!apiKey) {
    throw new TripGenerationError(
      "Trip generation is not configured. Set GEMINI_API_KEY.",
      503
    );
  }

  const prompt = `Create a realistic ${days}-day travel plan for ${location.trim()} for ${traveler}, with a ${budget} budget.
Return only valid JSON with exactly these top-level properties:
{
  "hotels": [{"hotelName": "string", "hotelAddress": "string", "price": "string", "rating": number, "description": "string"}],
  "itinerary": [{"day": number, "plan": [{"placeName": "string", "placeDetails": "string", "bestTime": "string", "ticketPricing": "string", "rating": number}] }]
}
Include a few hotel options and a useful plan for every day (days 1 through ${days}). Do not include markdown or properties outside this structure.`;

  let responseText;
  try {
    const client = new GoogleGenerativeAI(apiKey);
    const model = client.getGenerativeModel({
      model: modelName || "gemini-3.5-flash-lite",
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: 8192,
      },
    });
    const result = await model.generateContent(prompt);
    responseText = result.response.text();
  } catch (error) {
    const message = String(error.message || error);
    const providerStatus = error.status || error.response?.status;
    const safeMessage = message.replace(apiKey, "[redacted]");

    console.error("Trip generation provider error:", {
      status: providerStatus || null,
      message: safeMessage,
    });

    if (/API_KEY_INVALID|API key not valid/i.test(message)) {
      throw new TripGenerationError(
        "Gemini rejected GEMINI_API_KEY. Set a valid Google AI Studio key.",
        503
      );
    }
    if (providerStatus === 429) {
      throw new TripGenerationError(
        "Gemini quota or rate limit reached. Check the API key's quota and try again later.",
        503
      );
    }
    if (providerStatus === 404) {
      throw new TripGenerationError(
        "The configured Gemini model is unavailable. Check GEMINI_MODEL.",
        503
      );
    }

    throw new TripGenerationError(
      `Trip generation failed${providerStatus ? ` (${providerStatus})` : ""}: ${safeMessage.slice(0, 300)}`,
      502
    );
  }

  let trip;
  try {
    trip = JSON.parse(responseText);
  } catch {
    throw new TripGenerationError(
      "Gemini returned an invalid trip response. Please try again.",
      502
    );
  }

  if (
    !trip ||
    typeof trip !== "object" ||
    Array.isArray(trip) ||
    !Array.isArray(trip.hotels) ||
    !Array.isArray(trip.itinerary)
  ) {
    throw new TripGenerationError(
      "The AI returned an incomplete trip. Please try again.",
      502
    );
  }

  return trip;
}
