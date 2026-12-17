# NexusUnlocked PC — PlayForge-inspired UI refresh

This refresh keeps the existing Express + EJS project, gamepad icon, game catalogue, A+ page content, search/filter scripts, and game URL mappings. It updates the styling to a premium dark gaming-store look with violet-to-cyan accents inspired by PlayForge.

## Run locally

1. Install Node.js 18+.
2. From this folder run `npm install`.
3. Copy `.env.example` to `.env` if you want environment configuration, then set your own values.
4. Run `npm start` and open `http://localhost:3000`.

The current offer flow is a demo/test flow. Opening an offer link alone does not prove two offers were completed. Production unlocks require a real provider callback/postback and server-side completion storage.
