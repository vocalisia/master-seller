"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CONSENT_KEY = "master_seller_cookies";

type ConsentChoice = "accepted" | "rejected";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        setVisible(!localStorage.getItem(CONSENT_KEY));
      } catch {
        setVisible(true);
      }
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  function choose(choice: ConsentChoice) {
    const analytics = choice === "accepted" ? "granted" : "denied";

    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // The current choice still applies for this navigation if storage is unavailable.
    }

    window.gtag?.("consent", "update", {
      analytics_storage: analytics,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-xl border border-slate-700 bg-slate-900/95 p-5 text-slate-100 shadow-2xl shadow-black/40 backdrop-blur md:bottom-5"
    >
      <h2 id="cookie-consent-title" className="text-base font-semibold text-slate-50">
        Vos choix de confidentialité
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Google Analytics est activé uniquement avec votre accord pour mesurer l’utilisation du site. Vous pouvez
        refuser sans effet sur votre navigation. {" "}
        <Link href="/confidentialite" className="font-medium text-brand-400 underline underline-offset-2 hover:text-brand-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400">
          En savoir plus
        </Link>
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="min-h-[44px] rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-400 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="min-h-[44px] rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
        >
          Accepter
        </button>
      </div>
    </aside>
  );
}
