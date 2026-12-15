export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function notFound(_req, _res, next) {
  next(new HttpError(404, 'Route not found'));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  // Errors we threw on purpose carry a safe, user-friendly message.
  // Anything else is unexpected, so log it and hide the details from the client.
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }

  // Malformed JSON body from express.json()
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body.' });
  }

  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
}
