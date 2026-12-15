import { useState } from 'react';

import { getInitials } from '../utils/getInitials.js';

function ProductCard({ card }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${card.title}\n\n${card.description}\n\nTags: ${card.keywords.join(', ')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
      <div className="flex h-40 items-center justify-center bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500">
        <span className="text-5xl font-bold tracking-tight text-white/90" aria-hidden="true">
          {getInitials(card.productName)}
        </span>
      </div>

      <div className="space-y-4 p-6">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
          {card.category}
        </span>

        <h2 className="text-xl font-bold leading-snug text-slate-900">{card.title}</h2>

        <p className="text-sm leading-relaxed text-slate-600">{card.description}</p>

        <ul className="flex flex-wrap gap-2" aria-label="Keywords">
          {card.keywords.map((keyword) => (
            <li key={keyword} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              #{keyword}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleCopy}
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          {copied ? 'Copied!' : 'Copy details'}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
