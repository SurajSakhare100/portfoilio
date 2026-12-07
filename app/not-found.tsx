import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[720px] flex-col items-start justify-center px-5 py-24 sm:px-6 md:border-x md:border-hairline">
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
        Page not found
      </h1>
      <p className="mt-2 max-w-[46ch] text-sm text-ink-secondary">
        The page or case study you requested does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="pressable mt-5 inline-flex min-h-[38px] items-center rounded-lg bg-ink px-4 py-2 text-xs font-medium text-canvas hover:bg-ink/90"
      >
        Return to portfolio
      </Link>
    </div>
  );
}
