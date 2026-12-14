import axios from "axios";

const generateTripUrl = import.meta.env.PROD
  ? "/.netlify/functions/trips-generate"
  : "/api/trips/generate";

export const generateTrip = (tripPreferences) =>
  axios.post(generateTripUrl, tripPreferences);
