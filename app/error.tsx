"use client";

import Link from "next/link";
import { RotateCcw, ShieldAlert } from "lucide-react";
import { useEffect } from "react";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="error-shell">
      <section className="error-panel">
        <ShieldAlert size={34} aria-hidden="true" />
        <p className="eyebrow">System Alert</p>
        <h1>Page failed to load</h1>
        <p>
          The site hit a temporary runtime error. Try recovery first. If it keeps
          happening, restart the local server.
        </p>
        <div className="error-actions">
          <button className="primary-action" type="button" onClick={() => reset()}>
            <RotateCcw size={18} aria-hidden="true" />
            Try Again
          </button>
          <Link className="secondary-action" href="/">
            Back Home
          </Link>
        </div>
      </section>
    </main>
  );
}
