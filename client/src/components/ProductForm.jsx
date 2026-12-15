import { useState } from 'react';

const MAX_LENGTH = 80;

const SUGGESTIONS = [
  { productName: 'Wireless Noise-Cancelling Headphones', category: 'Electronics' },
  { productName: 'Organic Green Tea', category: 'Grocery' },
  { productName: 'Trail Running Shoes', category: 'Sports' },
];

function ProductForm({ onSubmit, loading }) {
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('');
  const [touched, setTouched] = useState(false);

  const isInvalid = !productName.trim() || !category.trim();

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched(true);
    if (isInvalid || loading) return;
    onSubmit({ productName: productName.trim(), category: category.trim() });
  };

  const applySuggestion = (suggestion) => {
    setProductName(suggestion.productName);
    setCategory(suggestion.category);
    setTouched(false);
  };

  const fieldClass = (value) =>
    `w-full rounded-lg border bg-white px-3 py-2.5 text-sm shadow-sm outline-none transition focus:ring-2 ${
      touched && !value.trim()
        ? 'border-red-400 focus:ring-red-200'
        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <div>
        <label htmlFor="productName" className="mb-1.5 block text-sm font-medium text-slate-700">
          Product name
        </label>
        <input
          id="productName"
          type="text"
          value={productName}
          maxLength={MAX_LENGTH}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="e.g. Stainless Steel Water Bottle"
          className={fieldClass(productName)}
        />
        {touched && !productName.trim() && <p className="mt-1 text-xs text-red-600">Please enter a product name.</p>}
      </div>

      <div>
        <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-slate-700">
          Category
        </label>
        <input
          id="category"
          type="text"
          value={category}
          maxLength={MAX_LENGTH}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="e.g. Home & Kitchen"
          className={fieldClass(category)}
        />
        {touched && !category.trim() && <p className="mt-1 text-xs text-red-600">Please enter a category.</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:bg-indigo-400"
      >
        {loading && (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
            <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="opacity-75" />
          </svg>
        )}
        {loading ? 'Generating...' : 'Generate Details'}
      </button>

      <div className="border-t border-slate-100 pt-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">Try an example</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s.productName}
              type="button"
              onClick={() => applySuggestion(s)}
              className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {s.productName}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}

export default ProductForm;
