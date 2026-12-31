export default function Loading() {
  return (
    <div
      data-loading-spinner="page"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-20"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <span className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-700 border-t-accent" />
      <p className="text-sm font-semibold tracking-wide text-zinc-300">
        Loading…
      </p>
    </div>
  );
}
