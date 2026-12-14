# CreateTrip AI

CreateTrip AI is a React/Vite travel planner with a small Express backend. The browser handles the UI, Google sign-in, and Firebase trip storage; the backend keeps the Gemini API key out of the frontend bundle.

## Project structure

- `src/` — frontend pages, components, and browser-side Firebase integration
- `backend/server.js` — trip generation API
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

Vite runs at `http://localhost:5173` and proxies `/api` requests to the backend at `http://localhost:3001`.

The Gemini key must be set as `GEMINI_API_KEY`. Create a Gemini key in [Google AI Studio](https://aistudio.google.com/apikey). `GEMINI_MODEL` is optional and defaults to `gemini-3.5-flash-lite`. Do not prefix the server key with `VITE_`; Vite exposes `VITE_` variables to browser code.

Useful checks:

```sh
npm run build
npm run lint
```
