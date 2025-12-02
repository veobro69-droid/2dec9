export function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted">
          Placeholder footer copy with balanced length for layout alignment.
        </p>
        <div className="flex gap-4 text-xs text-muted">
          <button className="underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded">
            Terms placeholder
          </button>
          <button className="underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded">
            Privacy placeholder
          </button>
        </div>
      </div>
    </footer>
  );
}


