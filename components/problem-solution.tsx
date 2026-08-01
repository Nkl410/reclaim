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
        Un système <em className="text-[#b4713a] italic">connecté</em>
      </>
    ),
    body: "Tous vos outils synchronisés au même endroit.",
  },
  {
    title: (
      <>
        Même vos process les plus complexes, <em className="text-[#b4713a] italic">automatisés</em>
      </>
    ),
    body: "Reclaim traite les tâches à forte valeur, avec la précision d'un expert.",
  },
  {
    title: (
      <>
        Fiable, <em className="text-[#b4713a] italic">même à grande échelle</em>
      </>
    ),
    body: "Vos règles métier appliquées à chaque fois, sans erreur ni oubli.",
  },
];

export default function ProblemSolution() {
  return (
    <section className="bg-white px-16 pt-[130px] pb-[140px] font-[family-name:var(--font-instrument)] text-[#1d2d40]">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-start gap-5 text-left">
          <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#b4713a] uppercase">
            Le problème
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[760px] text-balance font-[family-name:var(--font-newsreader)] text-[52px] leading-[1.12] font-normal tracking-[-0.01em] text-[#16283c]"
          >
            Vos équipes ne sont pas lentes.
            <br />
            <em className="font-normal text-[#b4713a] italic">Vos outils sont déconnectés.</em>
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: "0.16s" }}
            className="m-0 max-w-[560px] text-pretty text-lg leading-[1.65] text-[#1d2d40]/62"
          >
            Dans la plupart des PME, ce n&apos;est pas le manque d&apos;effort qui coûte du temps : c&apos;est la
            friction entre des outils qui ne communiquent pas. Reclaim connecte vos systèmes et élimine cette
            friction, une bonne fois pour toutes.
          </p>
        </div>

        <div className="mt-[72px] grid items-stretch gap-10" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))" }}>
          <div
            data-reveal
            style={{ transitionDelay: "0.1s" }}
            className="flex flex-col gap-7 rounded-lg border border-[#1d2d40]/9 bg-[#fbfbfa] p-10 px-11 shadow-[0_10px_30px_rgba(22,40,60,0.05)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_16px_42px_rgba(22,40,60,0.09)]"
          >
            <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.06em] text-[#16283c]/70">
              <span className="h-[7px] w-[7px] rounded-full border-[1.5px] border-[#1d2d40]/35" />
              Aujourd&apos;hui
            </span>
            <div className="flex flex-col gap-[22px]">
              {today.map((item, i) => (
                <div
                  key={item.title}
                  data-reveal
                  style={{ transitionDelay: `${0.25 + i * 0.13}s` }}
                  className="flex flex-col gap-1.5"
                >
                  <h3 className="m-0 font-[family-name:var(--font-newsreader)] text-[21px] leading-[1.3] font-normal text-[#16283c]/75">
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
            className="relative flex flex-col gap-7 overflow-hidden rounded-lg border border-[#b4713a]/35 bg-[linear-gradient(165deg,#fdf3e6,#fcf9f2)] p-10 px-11 shadow-[0_24px_60px_rgba(180,113,58,0.16)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_72px_rgba(180,113,58,0.22)]"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(217,142,74,0.14),rgba(217,142,74,0))]" />
            <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.06em] text-[#b4713a]">
              <span className="rc-pulse-dot h-[7px] w-[7px] rounded-full bg-[#b4713a]" />
              Avec Reclaim
            </span>
            <div className="flex flex-col gap-[22px]">
              {withReclaim.map((item, i) => (
                <div
                  key={item.body}
                  data-reveal
                  style={{ transitionDelay: `${0.37 + i * 0.13}s` }}
                  className="flex flex-col gap-1.5"
                >
                  <h3 className="m-0 font-[family-name:var(--font-newsreader)] text-[21px] leading-[1.3] font-normal text-[#16283c]">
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
