const stats = [
  { count: "3", suffix: "", pre: null, post: "secteurs", body: "déjà automatisés : juridique, ingénierie, private equity" },
  { count: "98", suffix: "%", pre: "jusqu'à", post: null, body: "de temps gagné sur une analyse" },
  { count: "30", suffix: "", pre: null, post: "min", body: "par dossier traité, au lieu de plusieurs jours" },
  { count: "100", suffix: "%", pre: null, post: null, body: "des données traitées sur les serveurs du client" },
];

const cases = [
  {
    title: "Conflit & Associés",
    sector: "Juridique",
    context: "Les analyses de dossiers mobilisaient jusqu'à 4 jours de travail manuel.",
    input: "Dossiers juridiques bruts, à traiter un par un.",
    build: "Extraction et analyse automatiques, données traitées sur leurs serveurs.",
    output: "Analyses prêtes à l'emploi ; l'humain ne fait plus que valider.",
    resultHeadline: "De 4 jours à 30 minutes",
    resultBody: "par analyse. Second contrat signé sur l'extraction visuelle.",
  },
  {
    title: "E Motors · projet DURA",
    sector: "Ingénierie",
    context: "Le process de durabilité reposait sur des analyses manuelles et des licences coûteuses.",
    input: "Données d'ingénierie dispersées, analysées manuellement.",
    build: "DURA, qui automatise le process et centralise les données.",
    output: "Calculs fiables et centralisés ; les ingénieurs valident, ils ne saisissent plus.",
    resultHeadline: "D'un mois à une semaine",
    resultBody: "maximum par analyse, avec des économies de licences.",
  },
  {
    title: "Cabinet de private equity",
    sector: "Finance",
    context: "La création d'analyses EBITDA reposait sur une extraction manuelle, environ une journée par dossier.",
    input: "Documents financiers bruts à traiter à la main.",
    build: "Extraction sécurisée et automatisée, connectée directement à l'EBITDA.",
    output: "EBITDA calculé automatiquement, fiable et sécurisé, sans ressaisie.",
    resultHeadline: "D'une journée à 30 minutes",
    resultBody: "par analyse.",
  },
];

function Arrow() {
  return (
    <div className="rc-io-arrow flex items-center justify-center">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0369a1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section id="cas-clients" className="border-t border-[#1B3A5B]/12 bg-white px-5 pt-14 pb-14 font-[family-name:var(--font-body)] text-[#1d2d40] sm:px-8 md:px-16 md:pt-20 md:pb-[88px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-start gap-5">
          <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#0369a1] uppercase">
            Études de cas
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[760px] text-balance font-[family-name:var(--font-heading)] text-[28px] leading-[1.2] font-bold tracking-[-0.01em] text-[#1B3A5B] sm:text-[34px] md:text-[40px] md:leading-[1.15]"
          >
            Des résultats concrets, <em className="font-extrabold text-[#0369a1] not-italic">mesurés chez nos clients.</em>
          </h2>
        </div>

        <div
          className="relative mt-9 overflow-hidden rounded-[10px] bg-cover bg-center md:mt-12"
          style={{ backgroundImage: "url('/assets/contact-bg.png')" }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,20,38,0.18),rgba(6,20,38,0.3))]" />
          <div
            className="relative z-[1] grid items-stretch gap-6 px-5 py-8 sm:gap-8 sm:px-10 sm:py-10"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))" }}
          >
            {stats.map((stat, i) => (
              <div key={stat.body} data-reveal style={{ transitionDelay: `${0.05 + i * 0.1}s` }} className="flex flex-col">
                <div className="flex h-[60px] items-baseline gap-2">
                  {stat.pre && (
                    <span className="font-[family-name:var(--font-heading)] text-[20px] leading-none font-semibold text-[#3fa9f5]/92 not-italic">
                      {stat.pre}
                    </span>
                  )}
                  <span
                    data-count={stat.count}
                    className="font-[family-name:var(--font-heading)] text-[60px] leading-none font-bold text-[#3fa9f5] tabular-nums"
                  >
                    {stat.count}
                  </span>
                  {stat.post && (
                    <span className="font-[family-name:var(--font-heading)] text-[20px] leading-none font-semibold text-[#3fa9f5]/92 not-italic">
                      {stat.post}
                    </span>
                  )}
                  {stat.suffix && (
                    <span className="font-[family-name:var(--font-heading)] text-[20px] leading-none font-semibold text-[#3fa9f5]/92 not-italic">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <div className="mt-4 mb-3 h-px bg-white/22" />
                <span className="h-11 text-[13.5px] leading-[1.55] text-[#efe7d6]/72">{stat.body}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-6 md:mt-12 md:gap-8">
          {cases.map((c, i) => (
            <div
              key={c.title}
              data-reveal
              style={{ transitionDelay: `${i * 0.08}s` }}
              className="overflow-hidden rounded-[10px] border border-[#1B3A5B]/12 bg-white p-6 px-6 shadow-[0_4px_18px_rgba(22,40,60,0.06)] sm:p-9 sm:px-10"
            >
              <div className="flex flex-wrap items-baseline gap-4">
                <h3 className="m-0 font-[family-name:var(--font-heading)] text-[20px] font-bold text-[#1B3A5B] sm:text-[26px]">{c.title}</h3>
                <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">{c.sector}</span>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">Contexte</span>
                <p className="m-0 max-w-[680px] text-pretty text-[15px] leading-[1.65] text-[#1B3A5B]/70">{c.context}</p>
              </div>
              <div
                className="rc-io-grid mt-5 grid items-stretch gap-4"
                style={{ gridTemplateColumns: "1fr 26px 1.25fr 26px 1fr" }}
              >
                <div className="flex flex-col gap-2 rounded-lg bg-[#FAF6EE] p-5 px-6">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">Ce qui entrait</span>
                  <p className="m-0 text-pretty text-[15px] leading-[1.55] text-[#1B3A5B]/70">{c.input}</p>
                </div>
                <Arrow />
                <div className="flex flex-col gap-2 rounded-lg border border-[#0369a1]/30 bg-white p-5 px-6">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#0369a1] uppercase">Ce qu&apos;on a mis en place</span>
                  <p className="m-0 text-pretty text-[15px] leading-[1.55] text-[#1B3A5B]/70">{c.build}</p>
                </div>
                <Arrow />
                <div className="flex flex-col gap-2 rounded-lg bg-[#FAF6EE] p-5 px-6">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">Ce qui en ressort</span>
                  <p className="m-0 text-pretty text-[15px] leading-[1.55] text-[#1B3A5B]/70">{c.output}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-baseline gap-4 border-t border-[#1B3A5B]/8 pt-4">
                <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">Résultat</span>
                <span className="font-[family-name:var(--font-heading)] text-[22px] leading-[1.15] font-bold text-[#0369a1] sm:text-[28px]">
                  {c.resultHeadline}
                </span>
                <span className="text-[15px] text-[#1B3A5B]/62">{c.resultBody}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
