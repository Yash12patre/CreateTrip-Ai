import { generateTripPlan, TripGenerationError } from "../../backend/tripGenerator.js";

export default async function tripsGenerate(request) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  try {
    const trip = await generateTripPlan(input, {
      apiKey: process.env.GEMINI_API_KEY,
      modelName: process.env.GEMINI_MODEL,
    });
    return Response.json(trip);
  } catch (error) {
    if (error instanceof TripGenerationError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("Unexpected Netlify trip function error:", error);
    return Response.json({ error: "Trip generation failed unexpectedly." }, { status: 500 });
  }
}
