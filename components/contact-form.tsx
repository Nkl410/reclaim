"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nom = String(data.get("nom") || "").trim();
    const entreprise = String(data.get("entreprise") || "").trim();
    const email = String(data.get("email") || "").trim();
    const tache = String(data.get("tache") || "").trim();

    const nextErrors: Record<string, string> = {};
    if (!nom) nextErrors.nom = "Merci d'indiquer votre nom.";
    if (!entreprise) nextErrors.entreprise = "Merci d'indiquer votre entreprise.";
    if (!email || !EMAIL_RE.test(email)) nextErrors.email = "Adresse email invalide.";
    if (!tache) nextErrors.tache = "Merci de décrire la tâche.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom, entreprise, email, tache }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col gap-3 rounded-[10px] border border-white/12 bg-[#0a1a2c]/42 p-6 px-6 backdrop-blur-[10px] sm:p-8 sm:px-8 md:p-10 md:px-[42px]">
        <h3 className="m-0 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#f2ead9]">
          Merci, c&apos;est envoyé.
        </h3>
        <p className="m-0 text-[15.5px] leading-[1.6] text-[#efe7d6]/72">
          On revient vers vous sous 24 heures ouvrées avec un créneau de 45 minutes.
        </p>
      </div>
    );
  }

  return (
    <form
      data-reveal
      style={{ transitionDelay: "0.12s" }}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-[18px] rounded-[10px] border border-white/12 bg-[#0a1a2c]/42 p-6 px-6 backdrop-blur-[10px] sm:p-8 sm:px-8 md:p-10 md:px-[42px]"
    >
      <label className="flex flex-col gap-[9px]">
        <span className="text-xs font-semibold tracking-[0.14em] text-[#efe7d6]/50 uppercase">Nom et prénom</span>
        <input
          className="rc-input rounded-[10px] border border-white/14 bg-[#06141d]/40 px-4 py-3.5 font-[inherit] text-[15.5px] text-[#f2ead9] transition-[border-color,background]"
          type="text"
          name="nom"
          placeholder="Claire Béranger"
        />
        {errors.nom && <span className="text-xs text-[#3fa9f5]">{errors.nom}</span>}
      </label>
      <label className="flex flex-col gap-[9px]">
        <span className="text-xs font-semibold tracking-[0.14em] text-[#efe7d6]/50 uppercase">Entreprise</span>
        <input
          className="rc-input rounded-[10px] border border-white/14 bg-[#06141d]/40 px-4 py-3.5 font-[inherit] text-[15.5px] text-[#f2ead9] transition-[border-color,background]"
          type="text"
          name="entreprise"
          placeholder="Perrin & Vasseur"
        />
        {errors.entreprise && <span className="text-xs text-[#3fa9f5]">{errors.entreprise}</span>}
      </label>
      <label className="flex flex-col gap-[9px]">
        <span className="text-xs font-semibold tracking-[0.14em] text-[#efe7d6]/50 uppercase">Email professionnel</span>
        <input
          className="rc-input rounded-[10px] border border-white/14 bg-[#06141d]/40 px-4 py-3.5 font-[inherit] text-[15.5px] text-[#f2ead9] transition-[border-color,background]"
          type="email"
          name="email"
          placeholder="claire@perrinvasseur.fr"
        />
        {errors.email && <span className="text-xs text-[#3fa9f5]">{errors.email}</span>}
      </label>
      <label className="flex flex-col gap-[9px]">
        <span className="text-xs font-semibold tracking-[0.14em] text-[#efe7d6]/50 uppercase">
          La tâche qui vous coûte le plus de temps
        </span>
        <textarea
          className="rc-input resize-y rounded-[10px] border border-white/14 bg-[#06141d]/40 px-4 py-3.5 font-[inherit] text-[15.5px] leading-[1.55] text-[#f2ead9] transition-[border-color,background]"
          name="tache"
          rows={4}
          placeholder="Classer les pièces reçues par mail et les saisir dans notre logiciel comptable, environ 400 par mois."
        />
        {errors.tache && <span className="text-xs text-[#3fa9f5]">{errors.tache}</span>}
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 flex items-center gap-3.5 self-start rounded-full border-0 bg-[#f5ecdb] px-[34px] py-[18px] font-[inherit] text-[15.5px] font-semibold tracking-[0.01em] text-[#1B3A5B] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? "Envoi en cours…" : "Demander un devis gratuit"}
        <svg width="20" height="14" viewBox="0 0 24 14" fill="none" stroke="#1B3A5B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 7h20M16 2l5 5-5 5" />
        </svg>
      </button>
      {status === "error" && (
        <p className="m-0 text-[13px] text-[#3fa9f5]">
          Une erreur est survenue, merci de réessayer dans un instant.
        </p>
      )}
      <p className="m-0 text-[12.5px] leading-[1.6] text-[#efe7d6]/50">
        Vos informations servent uniquement à préparer l&apos;appel.{" "}
        <Link href="/politique-de-confidentialite" className="text-[#3fa9f5]/90 underline underline-offset-[3px]">
          Voir la politique de confidentialité
        </Link>
        .
      </p>
    </form>
  );
}
