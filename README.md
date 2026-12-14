# CreateTrip AI

CreateTrip AI is a React/Vite travel planner. The browser handles the UI, Google sign-in, and Firebase trip storage; trip generation runs server-side through the Express API locally and a Netlify Function when deployed.

## Project structure

- `src/` — frontend pages, components, and browser-side Firebase integration
- `backend/` — shared trip-generation logic and local Express API
- `netlify/functions/` — server-side trip-generation function for Netlify
- `public/` — static frontend assets

## Run locally

1. Use Node.js 20 or newer and install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values for Firebase, Google OAuth, and Gemini.
3. Start both frontend and backend:

   ```sh
   npm run dev
   ```

Vite runs at `http://localhost:5173` and proxies local `/api` requests to the Express backend at `http://localhost:3001`. Production builds call the Netlify Function at `/.netlify/functions/trips-generate` directly.

Set `GEMINI_API_KEY` in `.env.local` for local development and in Netlify's environment variables for deployed Functions. Create a Gemini key in [Google AI Studio](https://aistudio.google.com/apikey). `GEMINI_MODEL` is optional and defaults to `gemini-3.5-flash-lite`. Do not prefix the Gemini key with `VITE_`; Vite exposes `VITE_` variables to browser code.

Useful checks:

```sh
npm run build
npm run lint
```
