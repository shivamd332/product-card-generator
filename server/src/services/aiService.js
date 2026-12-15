import { HttpError } from '../middleware/errorHandler.js';

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const REQUEST_TIMEOUT_MS = 20000;

// Gemini returns JSON that matches this schema, so we don't have to parse free text.
const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    description: { type: 'STRING' },
    keywords: { type: 'ARRAY', items: { type: 'STRING' } },
  },
  required: ['title', 'description', 'keywords'],
};

function buildPrompt(productName, category) {
  return [
    'You are an e-commerce copywriter.',
    `Write product card content for a product named "${productName}" in the category "${category}".`,
    'Return:',
    '- title: a catchy product title, maximum 60 characters',
    '- description: a short, persuasive description of 2 sentences, maximum 200 characters',
    '- keywords: 4 to 6 short, lowercase keywords or tags',
    'Do not invent technical specifications, prices or claims that cannot be verified.',
  ].join('\n');
}

// Normalises whatever the model returned so the UI always gets a predictable shape.
function normalise(raw) {
  const title = typeof raw?.title === 'string' ? raw.title.trim() : '';
  const description = typeof raw?.description === 'string' ? raw.description.trim() : '';
  const keywords = Array.isArray(raw?.keywords)
    ? [...new Set(raw.keywords.map((k) => String(k).trim().toLowerCase()).filter(Boolean))].slice(0, 6)
    : [];

  if (!title || !description || keywords.length === 0) {
    throw new HttpError(502, 'The AI returned an incomplete response. Please try again.');
  }

  return { title, description, keywords };
}

function mockCard(productName, category) {
  return {
    title: `${productName} - Premium ${category}`,
    description: `Meet the ${productName}, designed to make everyday ${category.toLowerCase()} better. Simple to use and built to last.`,
    keywords: [category.toLowerCase(), productName.toLowerCase(), 'bestseller', 'new arrival'],
  };
}

export async function generateProductCard(productName, category) {
  if (process.env.MOCK_AI === 'true') {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return mockCard(productName, category);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new HttpError(500, 'Server is missing GEMINI_API_KEY. Add it to server/.env');
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `${GEMINI_BASE_URL}/${model}:generateContent`;

  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: buildPrompt(productName, category) }] }],
        generationConfig: {
          temperature: 0.8,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
        },
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    if (err.name === 'TimeoutError') {
      throw new HttpError(504, 'The AI service took too long to respond. Please try again.');
    }
    throw new HttpError(502, 'Could not reach the AI service.');
  }

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    console.error('Gemini error', response.status, JSON.stringify(errBody));
    if (response.status === 429) {
      throw new HttpError(429, 'AI rate limit reached. Please wait a moment and try again.');
    }
    if (response.status === 400 || response.status === 403) {
      throw new HttpError(502, 'The AI service rejected the request. Check your API key and model name.');
    }
    throw new HttpError(502, 'The AI service returned an error.');
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new HttpError(502, 'The AI returned an empty response. Please try again.');
  }

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new HttpError(502, 'The AI returned a response that could not be read. Please try again.');
  }

  return normalise(parsed);
}
