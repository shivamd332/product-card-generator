# AI Product Card Generator

A small web app that generates product card content (title, short description and keywords) using AI and shows it as a styled product card.

Built for the **Indus Net Technologies** assignment: *AI Content Generator for Product Cards*.

## Features

- Form with **product name** and **category** (with validation)
- **Generate Details** button that calls an AI model through a REST API
- AI returns a **title**, **short description** and **keywords**
- Result is rendered as a styled **product card** with tags
- Loading spinner and skeleton card while the AI is working
- Clear error messages (empty input, rate limit, network or AI failure)
- Copy-to-clipboard button for the generated text
- Responsive layout (mobile and desktop)

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS v4 |
| Backend | Node.js, Express (small API proxy) |
| AI | Google Gemini API (REST), structured JSON output |

## Project Structure

```
product-card-generator/
├── client/                      # React + Tailwind frontend
│   └── src/
│       ├── components/          # ProductForm, ProductCard, CardSkeleton, ErrorMessage
│       ├── hooks/               # useGenerateProduct (loading / error / result state)
│       ├── services/            # aiService.js (all fetch calls)
│       ├── utils/               # small helpers
│       ├── App.jsx
│       └── main.jsx
├── server/                      # Express API
│   └── src/
│       ├── routes/              # POST /api/generate
│       ├── services/            # aiService.js (Gemini REST call)
│       ├── middleware/          # input validation, error handling
│       └── index.js
├── package.json                 # helper scripts
└── README.md
```

## Setup

**Requirements:** Node.js 18 or higher.

### 1. Get a free Gemini API key

Create a key at https://aistudio.google.com/app/apikey

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure the server

```bash
cd server
cp .env.example .env
```

Open `server/.env` and set your key:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run the app

Use two terminals from the project root:

```bash
# Terminal 1 - backend (http://localhost:5000)
npm run dev:server

# Terminal 2 - frontend (http://localhost:5173)
npm run dev:client
```

Open http://localhost:5173

> **No API key yet?** Set `MOCK_AI=true` in `server/.env`. The server then returns sample data so you can try the UI without calling any AI service.

## API

`POST /api/generate`

Request:
```json
{ "productName": "Organic Green Tea", "category": "Grocery" }
```

Response:
```json
{
  "title": "...",
  "description": "...",
  "keywords": ["...", "..."]
}
```

Errors return `{ "error": "message" }` with a suitable status code (400 for invalid input, 429 for rate limits, 502/504 for AI failures).

## Design Choices

- **Backend proxy instead of calling the AI from the browser.** Any key placed in frontend code can be read by anyone using the site. The Express server keeps the key private, and also lets me validate input and shape the response.
- **Structured JSON output from the model.** The request uses Gemini's `responseSchema`, so the model returns `title`, `description` and `keywords` as JSON. This avoids fragile text parsing. The server still normalises the result (trims, lowercases and de-duplicates keywords, rejects incomplete responses).
- **Simple state management.** The app is small, so `useState` inside one custom hook (`useGenerateProduct`) is enough. It holds the card, loading and error state, and cancels an old request when a new one starts. A library like Redux would be unnecessary here.
- **Separation of concerns.** Components only render UI, the hook handles state, and the service file handles network calls. This keeps each file small and easy to test.
- **Tailwind CSS for styling.** Utility classes keep styles next to the markup, with no separate CSS files to manage.
- **Skeleton loader.** A placeholder card of the same size avoids layout jumps while waiting for the AI.
- **Accessibility basics.** Labelled inputs, `role="alert"` for errors, and `aria-live` on the result area.

## Where AI Was Used

1. **In the product (the feature itself).** The app sends the product name and category to the Gemini API with a prompt that asks for a title (max 60 characters), a 2-sentence description (max 200 characters) and 4-6 keywords. The response is constrained to a JSON schema. See `server/src/services/aiService.js`.
2. **While building the project.** I used an AI assistant (Claude) to help scaffold the project, and I reviewed and tested the code myself.

## Possible Improvements

- Save a history of generated cards
- Let the user pick a tone (formal, playful, luxury)
- Add rate limiting on the server
- Add unit tests (Vitest for the client, supertest for the API)

## License

MIT
