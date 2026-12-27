# Orion Frontend

Web client for [Orion](https://github.com/yakudev/orion), a personal AI agent that records expenses and income from
plain-language messages.

> **Status:** personal project at an early stage. Habits and career appear as "coming soon" and are not implemented.

## What it includes

- **Chat** with the agent, one session at a time.
- **Weekly summary** with expenses, income and a breakdown by category.
- **Memory** view to read and add the long-term facts the agent uses as context.

## Tech stack

Vue 3 · TypeScript · Pinia · Vue Router · Axios · Vite · Vitest

## Run it locally

Start the [Orion API](https://github.com/yakudev/orion#run-it-locally) first. You need Node.js 20.19 or later, or 22.12 or later.

```bash
git clone https://github.com/yakudev/orion-frontend.git
cd orion-frontend
npm install
npm run dev        # http://localhost:5173
npm run test:unit  # store tests
```

The client calls `http://localhost:3000` by default. Set `VITE_API_URL` to use another address.

## Structure

```
src/
├── api/          # HTTP client for the Orion API
├── stores/       # Pinia stores: chat, finance and memory
├── components/   # Chat, layout and memory components
├── views/        # Chat and memory pages
└── types/        # API types
```

## Author

Built by [Yaku Mateo Guzmán](https://github.com/yakumateo).
