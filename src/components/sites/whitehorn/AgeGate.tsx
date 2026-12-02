"use client";

import { useEffect, useState } from "react";
import { WhitehornEmblem } from "./Header";

/**
 * Age gate: a small centred box over the live site, shown on every
 * full page load / refresh. No persistence — refreshing asks again.
 * "Yes" dismisses it; "No" shows a polite stop screen inside the box.
 */
export function AgeGate() {
  const [verified, setVerified] = useState(false);
  const [declined, setDeclined] = useState(false);

  useEffect(() => {
    if (verified) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [verified]);

  if (verified) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-juniper-950/60 backdrop-blur-sm px-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      <div className="animate-wh-reveal w-full max-w-sm rounded-md border border-hairline bg-stone-surface px-6 py-7 text-center shadow-xl">
        <WhitehornEmblem className="mx-auto h-12 w-12" />
        {declined ? (
          <>
            <h2
              id="age-gate-title"
              className="disp mt-5 text-2xl font-extrabold leading-tight text-ink"
            >
              Come back when you&rsquo;re 18.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              You must be of legal drinking age to enter Whitehorn&rsquo;s Liquor
              Store.
            </p>
            <a
              href="https://www.google.com"
              className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-juniper-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-juniper-800"
            >
              Leave the site
            </a>
          </>
        ) : (
          <>
            <h2
              id="age-gate-title"
              className="disp mt-5 text-2xl font-extrabold leading-tight text-ink"
            >
              Are you 18 or older?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              You must be of legal drinking age to enter Whitehorn&rsquo;s Liquor
              Store.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                autoFocus
                onClick={() => setVerified(true)}
                className="inline-flex w-full items-center justify-center rounded-md bg-juniper-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-juniper-800"
              >
                Yes, I&rsquo;m 18 or older
              </button>
              <button
                type="button"
                onClick={() => setDeclined(true)}
                className="inline-flex w-full items-center justify-center rounded-md border border-hairline bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-juniper-800"
              >
                No, I&rsquo;m under 18
              </button>
            </div>
            <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
              Please drink responsibly.
              <br />
              4525 52 Street NE, Calgary
            </p>
          </>
        )}
      </div>
    </div>
  );
}
