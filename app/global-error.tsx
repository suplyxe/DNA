"use client";

import { RotateCcw, ShieldAlert } from "lucide-react";
import "./globals.css";

export default function GlobalError({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="error-shell">
          <section className="error-panel">
            <ShieldAlert size={34} aria-hidden="true" />
            <p className="eyebrow">Critical Alert</p>
            <h1>DNA site recovered a crash</h1>
            <p>
              A critical app error was caught before the screen stayed broken.
              Retry the render or refresh the browser.
            </p>
            <div className="error-actions">
              <button className="primary-action" type="button" onClick={() => reset()}>
                <RotateCcw size={18} aria-hidden="true" />
                Retry
              </button>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
