// Shown while the AI is generating, so the layout doesn't jump when the card arrives.
function CardSkeleton() {
  return (
    <div
      className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200"
      role="status"
      aria-label="Generating product card"
    >
      <div className="h-40 bg-slate-200" />
      <div className="space-y-4 p-6">
        <div className="h-5 w-24 rounded-full bg-slate-200" />
        <div className="h-6 w-3/4 rounded bg-slate-200" />
        <div className="space-y-2">
          <div className="h-3 rounded bg-slate-200" />
          <div className="h-3 rounded bg-slate-200" />
          <div className="h-3 w-2/3 rounded bg-slate-200" />
        </div>
        <div className="flex gap-2">
          <div className="h-6 w-16 rounded-md bg-slate-200" />
          <div className="h-6 w-20 rounded-md bg-slate-200" />
          <div className="h-6 w-14 rounded-md bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export default CardSkeleton;
