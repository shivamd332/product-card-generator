import { useCallback, useEffect, useRef, useState } from 'react';

import { generateProductDetails } from '../services/aiService.js';

// Keeps all request state (loading / error / result) in one place.
export function useGenerateProduct() {
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const controllerRef = useRef(null);

  // Cancel any in-flight request if the component unmounts.
  useEffect(() => () => controllerRef.current?.abort(), []);

  const generate = useCallback(async (input) => {
    // A new request replaces the previous one.
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError('');

    try {
      const result = await generateProductDetails(input, controller.signal);
      setCard({ ...result, productName: input.productName, category: input.category });
    } catch (err) {
      if (err.name === 'AbortError') return;
      setCard(null);
      setError(err.message);
    } finally {
      if (controllerRef.current === controller) setLoading(false);
    }
  }, []);

  return { card, loading, error, generate };
}
