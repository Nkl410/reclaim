"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "reclaim-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      queueMicrotask(() => setVisible(true));
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Préférences cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0d2035]/97 px-5 py-5 backdrop-blur-md sm:px-8 md:px-16"
    >
      <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 max-w-[640px] text-pretty text-[13.5px] leading-[1.6] text-[#efe7d6]/80">
          Nous utilisons des cookies pour assurer le bon fonctionnement du site et mesurer son audience de façon
          anonyme. Vous pouvez accepter ou refuser leur utilisation à tout moment.{" "}
          <Link href="/politique-de-confidentialite" className="underline underline-offset-[3px] hover:text-white">
            En savoir plus
          </Link>
          .
        </p>
        <div className="flex flex-shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => choose("declined")}
            className="cursor-pointer rounded-full border border-[#efe7d6]/30 px-5 py-2.5 text-[13.5px] font-semibold text-[#efe7d6]/80 transition-colors hover:border-white hover:text-white"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="cursor-pointer rounded-full bg-[#f5eedd] px-5 py-2.5 text-[13.5px] font-semibold text-[#14304d] transition-colors hover:bg-white"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
