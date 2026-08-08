const today = [
  {
    title: "Outils déconnectés",
    body: "Vos logiciels ne se parlent pas, les données se ressaisissent à la main.",
  },
  {
    title: "Des tâches complexes bloquées sur l'humain",
    body: "Extraction de documents, contrôles, calculs métier : un travail d'expert, chronophage et exposé à l'erreur.",
  },
  {
    title: "Aucune fiabilité à grande échelle",
    body: "Plus le volume augmente, plus les erreurs et les retards s'accumulent.",
  },
];

const withReclaim = [
  {
    title: (
      <>
        Un système <em className="font-extrabold text-[#0369a1] not-italic">connecté</em>
      </>
    ),
    body: "Tous vos outils synchronisés au même endroit.",
  },
  {
    title: (
      <>
        Même vos process les plus complexes, <em className="font-extrabold text-[#0369a1] not-italic">automatisés par l&apos;IA</em>
      </>
    ),
    body: "Reclaim traite les tâches à forte valeur, avec la précision d'un expert.",
  },
  {
    title: (
      <>
        Fiable, <em className="font-extrabold text-[#0369a1] not-italic">même à grande échelle</em>
      </>
    ),
    body: "Vos règles métier appliquées à chaque fois, sans erreur ni oubli.",
  },
];

export default function ProblemSolution() {
  return (
    <section id="services" className="bg-white px-5 pt-14 pb-14 font-[family-name:var(--font-body)] text-[#1d2d40] sm:px-8 md:px-16 md:pt-20 md:pb-[88px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-start gap-5 text-left">
          <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#0369a1] uppercase">
            Services
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[760px] text-balance font-[family-name:var(--font-heading)] text-[28px] leading-[1.2] font-bold tracking-[-0.01em] text-[#16283c] sm:text-[34px] md:text-[40px] md:leading-[1.15]"
          >
            Automatisation intelligente, <em className="font-extrabold text-[#0369a1] not-italic">accompagnement humain.</em>
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: "0.16s" }}
            className="m-0 max-w-[560px] text-pretty text-base leading-[1.6] text-[#1d2d40]/70 sm:text-lg"
          >
            Nous identifions ce qui vous fait perdre du temps, pour optimiser vos processus et vous en libérer.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 sm:gap-8 md:mt-12" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))" }}>
          <div
            data-reveal
            style={{ transitionDelay: "0.1s" }}
            className="flex flex-col gap-5 rounded-lg border border-[#1d2d40]/9 bg-[#fbfbfa] p-6 px-6 shadow-[0_10px_30px_rgba(22,40,60,0.05)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_16px_42px_rgba(22,40,60,0.09)] sm:p-7 sm:px-8"
          >
            <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.06em] text-[#16283c]/70">
              <span className="h-[7px] w-[7px] rounded-full border-[1.5px] border-[#1d2d40]/35" />
              Aujourd&apos;hui
            </span>
            <div className="flex flex-col gap-4">
              {today.map((item, i) => (
                <div
                  key={item.title}
                  data-reveal
                  style={{ transitionDelay: `${0.25 + i * 0.13}s` }}
                  className="flex flex-col gap-1.5"
                >
                  <h3 className="m-0 font-[family-name:var(--font-heading)] text-[19px] leading-[1.3] font-semibold text-[#16283c]/75">
                    {item.title}
                  </h3>
                  <p className="m-0 text-pretty text-[15px] leading-[1.6] text-[#1d2d40]/50">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            data-reveal
            style={{ transitionDelay: "0.22s" }}
            className="relative flex flex-col gap-5 overflow-hidden rounded-lg border border-[#0369a1]/35 bg-[linear-gradient(165deg,#eff8ff,#fafcff)] p-6 px-6 shadow-[0_24px_60px_rgba(3,105,161,0.16)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_72px_rgba(3,105,161,0.22)] sm:p-7 sm:px-8"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(3,105,161,0.14),rgba(3,105,161,0))]" />
            <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.06em] text-[#0369a1]">
              <span className="rc-pulse-dot h-[7px] w-[7px] rounded-full bg-[#0369a1]" />
              Avec Reclaim
            </span>
            <div className="flex flex-col gap-4">
              {withReclaim.map((item, i) => (
                <div
                  key={item.body}
                  data-reveal
                  style={{ transitionDelay: `${0.37 + i * 0.13}s` }}
                  className="flex flex-col gap-1.5"
                >
                  <h3 className="m-0 font-[family-name:var(--font-heading)] text-[19px] leading-[1.3] font-semibold text-[#16283c]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-pretty text-[15px] leading-[1.6] text-[#1d2d40]/70">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
