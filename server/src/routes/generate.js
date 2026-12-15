import { Router } from 'express';

import { validateProductInput } from '../middleware/validate.js';
import { generateProductCard } from '../services/aiService.js';

const router = Router();

router.post('/', validateProductInput, async (req, res, next) => {
  try {
    const { productName, category } = req.productInput;
    const card = await generateProductCard(productName, category);
    res.json(card);
  } catch (err) {
    next(err);
  }
});

export default router;
