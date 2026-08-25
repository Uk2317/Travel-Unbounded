/**
 * error.tsx — Global Error Boundary (App Router)
 *
 * Catches runtime errors in any child component and displays a
 * user-friendly fallback UI with a "Try Again" button that calls
 * Next.js's reset() to re-render the route.
 *
 * Must be a client component ("use client") per Next.js requirements.
 */
"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">😟</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Something went wrong
        </h2>
        <p className="text-gray-600 mb-6">
          We&apos;re sorry, an unexpected error occurred. Please try again.
        </p>
        <button
          onClick={reset}
          className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
