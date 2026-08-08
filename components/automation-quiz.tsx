"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";

type Option = { label: string; points: number };
type Question = { q: string; options: Option[] };

const questions: Question[] = [
  {
    q: "Chaque semaine, combien de temps votre équipe perd sur des tâches répétitives (saisie, classement, relances) ?",
    options: [
      { label: "Moins de 5h", points: 1 },
      { label: "5 à 15h", points: 2 },
      { label: "15 à 30h", points: 3 },
      { label: "Plus de 30h", points: 4 },
    ],
  },
  {
    q: "Vos outils (CRM, email, logiciel métier, comptabilité…) : connectés entre eux ?",
    options: [
      { label: "Oui, tout est connecté", points: 1 },
      { label: "Partiellement", points: 2 },
      { label: "Non, on ressaisit tout à la main", points: 4 },
    ],
  },
  {
    q: "Vous traitez des documents (factures, dossiers, PDF) manuellement ?",
    options: [
      { label: "Rarement", points: 1 },
      { label: "Occasionnellement", points: 2 },
      { label: "Régulièrement, en volume", points: 4 },
    ],
  },
  {
    q: "Combien de personnes sont mobilisées sur ces tâches manuelles ?",
    options: [
      { label: "1 personne", points: 1 },
      { label: "2 à 5 personnes", points: 2 },
      { label: "Plus de 5 personnes", points: 4 },
    ],
  },
  {
    q: "Le volume de dossiers ou de tâches augmente avec le temps ?",
    options: [
      { label: "Stable", points: 1 },
      { label: "En légère hausse", points: 2 },
      { label: "En forte croissance", points: 4 },
    ],
  },
];

function scoreTier(percent: number) {
  if (percent >= 67) {
    return {
      label: "Fort potentiel d'automatisation",
      body: "Vous perdez plusieurs heures chaque semaine sur des tâches qui peuvent être automatisées rapidement.",
    };
  }
  if (percent >= 34) {
    return {
      label: "Bon potentiel d'automatisation",
      body: "Plusieurs de vos process gagneraient à être connectés et automatisés.",
    };
  }
  return {
    label: "Potentiel modéré",
    body: "Vos process sont déjà plutôt efficaces. Un audit gratuit confirme ce qui reste à gagner.",
  };
}

export default function AutomationQuiz() {
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [revealed, setRevealed] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);

  const allAnswered = answers.every((a) => a !== null);

  const percent = useMemo(() => {
    const total = answers.reduce<number>((sum, a) => sum + (a ?? 0), 0);
    const min = questions.length * 1;
    const max = questions.length * 4;
    return Math.round(((total - min) / (max - min)) * 100);
  }, [answers]);

  useEffect(() => {
    if (!revealed) return;
    const target = Math.max(0, Math.min(100, percent));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    const dur = reducedMotion ? 0 : 900;
    let raf: number;
    const tick = (now: number) => {
      const t = dur === 0 ? 1 : Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayScore(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [revealed, percent]);

  function handleSelect(qIndex: number, points: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[qIndex] = points;
      return next;
    });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!allAnswered) return;
    setRevealed(true);
  }

  function handleReset() {
    setAnswers(Array(questions.length).fill(null));
    setRevealed(false);
    setDisplayScore(0);
  }

  const tier = scoreTier(percent);

  return (
    <section className="border-t border-[#1B3A5B]/12 bg-white px-5 pt-14 pb-14 font-[family-name:var(--font-body)] text-[#1d2d40] sm:px-8 md:px-16 md:pt-20 md:pb-[88px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-start gap-5">
          <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#0369a1] uppercase">
            Diagnostic
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[760px] text-balance font-[family-name:var(--font-heading)] text-[28px] leading-[1.2] font-bold tracking-[-0.01em] text-[#1B3A5B] sm:text-[34px] md:text-[40px] md:leading-[1.15]"
          >
            Analysez, optimisez, <em className="font-extrabold text-[#0369a1] not-italic">progressez.</em>
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: "0.16s" }}
            className="m-0 max-w-[560px] text-pretty text-base leading-[1.6] text-[#1d2d40]/70 sm:text-lg"
          >
            5 questions, 30 secondes, un potentiel chiffré.
          </p>
        </div>

        <div
          data-reveal
          style={{ transitionDelay: "0.22s" }}
          className="mt-9 overflow-hidden rounded-[10px] border border-[#0369a1]/16 bg-[linear-gradient(165deg,#eff8ff,#fafcff)] shadow-[0_10px_30px_rgba(22,40,60,0.05)] md:mt-12"
        >
          {!revealed ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-7 p-6 px-6 sm:gap-8 sm:p-9 sm:px-10">
              {questions.map((question, qi) => (
                <fieldset key={question.q} className="m-0 flex flex-col gap-4 border-0 p-0">
                  <legend className="m-0 p-0 text-[15.5px] font-semibold leading-[1.4] text-[#1B3A5B]">
                    {qi + 1}. {question.q}
                  </legend>
                  <div className="flex flex-wrap gap-2.5">
                    {question.options.map((opt) => {
                      const checked = answers[qi] === opt.points;
                      return (
                        <label
                          key={opt.label}
                          className={`cursor-pointer rounded-full border px-4 py-2 text-[14px] transition-colors ${
                            checked
                              ? "border-[#0369a1] bg-[#0369a1] text-white"
                              : "border-[#1B3A5B]/16 bg-white text-[#1B3A5B]/75 hover:border-[#0369a1]/50"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${qi}`}
                            className="sr-only"
                            checked={checked}
                            onChange={() => handleSelect(qi, opt.points)}
                          />
                          {opt.label}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}

              <button
                type="submit"
                disabled={!allAnswered}
                className="mt-2 flex cursor-pointer items-center justify-center gap-3 self-stretch rounded-full bg-[#0369a1] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#04568c] disabled:cursor-not-allowed disabled:opacity-40 sm:self-start sm:px-[34px] sm:py-[16px] sm:text-[15.5px]"
              >
                Voir mon potentiel d&apos;automatisation
                <svg width="20" height="14" viewBox="0 0 24 14" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 7h20M16 2l5 5-5 5" />
                </svg>
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-start gap-7 p-6 px-6 sm:p-9 sm:px-10 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="flex flex-shrink-0 flex-col items-center">
                  <span className="font-[family-name:var(--font-heading)] text-[44px] leading-none font-extrabold text-[#0369a1] tabular-nums sm:text-[56px]">
                    {displayScore}%
                  </span>
                  <span className="mt-1 text-[11px] tracking-[0.1em] text-[#1B3A5B]/45 uppercase">Potentiel</span>
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <span className="font-[family-name:var(--font-heading)] text-[18px] font-bold text-[#1B3A5B] sm:text-[19px]">
                    {tier.label}
                  </span>
                  <p className="m-0 max-w-[420px] text-[14.5px] leading-[1.55] text-[#1B3A5B]/65">{tier.body}</p>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-3 md:w-auto">
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#0369a1] px-[30px] py-[15px] text-[15px] font-semibold text-white transition-colors hover:bg-[#04568c] sm:w-auto"
                >
                  Réserver mon audit gratuit
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer text-[13px] text-[#1B3A5B]/50 underline underline-offset-[3px] transition-colors hover:text-[#1B3A5B]"
                >
                  Refaire le test
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
