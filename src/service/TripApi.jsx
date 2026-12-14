import axios from "axios";

export const generateTrip = (tripPreferences) =>
  axios.post("/api/trips/generate", tripPreferences);
