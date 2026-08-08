"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const links = [
  { label: "Services", href: "#services" },
  { label: "Méthode", href: "#methode" },
  { label: "Cas clients", href: "#cas-clients" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <nav className="relative z-[2] flex flex-wrap items-center justify-between gap-6 px-5 py-5 sm:px-8 md:px-16 md:py-6">
        <a
          href="#"
          className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[22px] font-bold tracking-[0.01em] text-[#f5eedd] md:text-[24px]"
        >
          Reclaim<span className="text-[#3fa9f5]">.</span>
        </a>

        <div className="hidden items-center gap-[clamp(18px,3vw,40px)] text-sm font-medium tracking-[0.12em] uppercase md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap py-2 text-[#efe7d6]/75 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden whitespace-nowrap rounded-full border border-[#efe7d6]/40 px-[22px] py-[10px] text-sm font-semibold tracking-[0.1em] text-[#f5eedd] uppercase transition-colors hover:border-[#f5eedd] hover:bg-[#efe7d6]/8 md:inline-block"
        >
          Parler à un expert
        </a>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex h-10 w-10 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#efe7d6]/30 text-[#f5eedd] md:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </nav>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[999] flex flex-col bg-[#0d2035] md:hidden">
            <div className="flex items-center justify-between px-5 py-5 sm:px-8">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[22px] font-bold tracking-[0.01em] text-[#f5eedd]"
              >
                Reclaim<span className="text-[#3fa9f5]">.</span>
              </a>
              <button
                type="button"
                aria-label="Fermer le menu"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#efe7d6]/30 text-[#f5eedd]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="flex flex-1 flex-col items-start justify-center gap-1 px-5 sm:px-8">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="w-full rounded-lg px-3 py-4 text-[22px] font-semibold tracking-[-0.01em] text-[#efe7d6]/90 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="px-5 pb-8 sm:px-8">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-full border border-[#efe7d6]/40 px-[22px] py-[14px] text-sm font-semibold tracking-[0.1em] text-[#f5eedd] uppercase"
              >
                Parler à un expert
              </a>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
