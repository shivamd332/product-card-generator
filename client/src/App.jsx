import ProductForm from './components/ProductForm.jsx';
import ProductCard from './components/ProductCard.jsx';
import CardSkeleton from './components/CardSkeleton.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import { useGenerateProduct } from './hooks/useGenerateProduct.js';

function App() {
  const { card, loading, error, generate } = useGenerateProduct();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-10 sm:py-16">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">AI Product Card Generator</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-500">
          Enter a product name and category. AI will write the title, description and keywords for your product card.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <ProductForm onSubmit={generate} loading={loading} />

        <section aria-live="polite" className="space-y-4">
          {error && <ErrorMessage message={error} />}

          {loading && <CardSkeleton />}

          {!loading && card && <ProductCard card={card} />}

          {!loading && !card && !error && (
            <div className="flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center text-sm text-slate-400">
              Your generated product card will appear here.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
