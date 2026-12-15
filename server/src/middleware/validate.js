import { HttpError } from './errorHandler.js';

const MAX_LENGTH = 80;

function clean(value) {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
}

export function validateProductInput(req, _res, next) {
  const productName = clean(req.body?.productName);
  const category = clean(req.body?.category);

  if (!productName || !category) {
    return next(new HttpError(400, 'Both product name and category are required.'));
  }

  if (productName.length > MAX_LENGTH || category.length > MAX_LENGTH) {
    return next(new HttpError(400, `Each field must be ${MAX_LENGTH} characters or fewer.`));
  }

  req.productInput = { productName, category };
  next();
}
