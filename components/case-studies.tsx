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
    input: "Des dossiers juridiques bruts, documents textuels à analyser un par un.",
    build:
      "Une application sur-mesure qui extrait et analyse les documents automatiquement, avec les données traitées directement sur leurs serveurs pour préserver la confidentialité.",
    output: "Des analyses claires et prêtes à l'emploi, l'humain n'intervenant plus que pour valider.",
    resultHeadline: "De 4 jours à 30 minutes",
    resultBody: "par analyse. Second contrat signé sur l'extraction visuelle.",
  },
  {
    title: "E-Motors · projet DURA",
    sector: "Ingénierie",
    context: "Le process de durabilité reposait sur des analyses d'ingénierie longues et manuelles, avec des licences coûteuses.",
    input: "Des données d'ingénierie dispersées, analysées manuellement.",
    build: "L'application DURA, qui automatise tout le process de durabilité et rassemble les données au même endroit.",
    output: "Des calculs de durabilité fiables et centralisés ; les ingénieurs se concentrent sur la validation, plus sur la saisie.",
    resultHeadline: "D'un mois à une semaine",
    resultBody: "maximum par analyse, avec des économies de licences.",
  },
  {
    title: "Cabinet de private equity",
    sector: "Finance",
    context: "La création d'analyses EBITDA reposait sur une extraction manuelle, environ une journée par dossier.",
    input: "Des documents financiers bruts à traiter à la main.",
    build:
      "Une extraction de documents sécurisée et entièrement automatisée, qui alimente directement la création d'EBITDA, conforme à leurs exigences de confidentialité.",
    output: "Un EBITDA calculé automatiquement, fiable et sécurisé, sans ressaisie manuelle.",
    resultHeadline: "D'une journée à 30 minutes",
    resultBody: "par analyse.",
  },
];

function Arrow() {
  return (
    <div className="rc-io-arrow flex items-center justify-center">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2703D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section className="border-t border-[#1B3A5B]/12 bg-white px-16 pt-[130px] pb-[150px] font-[family-name:var(--font-instrument)] text-[#1d2d40]">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-start gap-5">
          <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#C2703D] uppercase">
            Études de cas
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[760px] text-balance font-[family-name:var(--font-newsreader)] text-[52px] leading-[1.12] font-normal tracking-[-0.01em] text-[#1B3A5B]"
          >
            Résultats. <em className="text-[#C2703D] italic">Ce que nos clients ont récupéré.</em>
          </h2>
        </div>

        <div
          className="relative mt-[72px] overflow-hidden rounded-[10px] bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/contact-bg.png')" }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,20,38,0.35),rgba(6,20,38,0.5))]" />
          <div
            className="relative z-[1] grid items-stretch gap-12 px-12 py-14"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}
          >
            {stats.map((stat, i) => (
              <div key={stat.body} data-reveal style={{ transitionDelay: `${0.05 + i * 0.1}s` }} className="flex flex-col">
                <div className="flex h-[76px] items-baseline gap-2.5">
                  {stat.pre && (
                    <span className="font-[family-name:var(--font-newsreader)] text-[26px] leading-none text-[#e8bd8a]/92 italic">
                      {stat.pre}
                    </span>
                  )}
                  <span
                    data-count={stat.count}
                    className="font-[family-name:var(--font-newsreader)] text-[76px] leading-none text-[#e8bd8a] tabular-nums"
                  >
                    {stat.count}
                  </span>
                  {stat.post && (
                    <span className="font-[family-name:var(--font-newsreader)] text-[26px] leading-none text-[#e8bd8a]/92 italic">
                      {stat.post}
                    </span>
                  )}
                  {stat.suffix && (
                    <span className="font-[family-name:var(--font-newsreader)] text-[26px] leading-none text-[#e8bd8a]/92 italic">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <div className="mt-5 mb-3.5 h-px bg-white/22" />
                <span className="h-11 text-[13.5px] leading-[1.55] text-[#efe7d6]/72">{stat.body}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[72px] flex flex-col gap-12">
          {cases.map((c, i) => (
            <div
              key={c.title}
              data-reveal
              style={{ transitionDelay: `${i * 0.08}s` }}
              className="overflow-hidden rounded-[10px] border border-[#1B3A5B]/12 bg-white p-14 px-[60px] shadow-[0_4px_18px_rgba(22,40,60,0.06)]"
            >
              <div className="flex flex-wrap items-baseline gap-4">
                <h3 className="m-0 font-[family-name:var(--font-newsreader)] text-[32px] font-normal text-[#1B3A5B]">{c.title}</h3>
                <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">{c.sector}</span>
              </div>
              <div className="mt-7 flex flex-col gap-2.5">
                <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">Contexte</span>
                <p className="m-0 max-w-[680px] text-pretty text-[15px] leading-[1.65] text-[#1B3A5B]/62">{c.context}</p>
              </div>
              <div
                className="rc-io-grid mt-[26px] grid items-stretch gap-[18px]"
                style={{ gridTemplateColumns: "1fr 26px 1.25fr 26px 1fr" }}
              >
                <div className="flex flex-col gap-2.5 rounded-lg bg-[#FAF6EE] p-7 px-[30px]">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">Ce qui entrait — input</span>
                  <p className="m-0 text-pretty text-[15.5px] leading-[1.62] text-[#1B3A5B]/62">{c.input}</p>
                </div>
                <Arrow />
                <div className="flex flex-col gap-2.5 rounded-lg border border-[#C2703D]/30 bg-white p-7 px-[30px]">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#C2703D] uppercase">Ce qu&apos;on a mis en place</span>
                  <p className="m-0 text-pretty text-[15.5px] leading-[1.62] text-[#1B3A5B]/62">{c.build}</p>
                </div>
                <Arrow />
                <div className="flex flex-col gap-2.5 rounded-lg bg-[#FAF6EE] p-7 px-[30px]">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">Ce qui en ressort — output</span>
                  <p className="m-0 text-pretty text-[15.5px] leading-[1.62] text-[#1B3A5B]/62">{c.output}</p>
                </div>
              </div>
              <div className="mt-[26px] flex flex-wrap items-baseline gap-4 border-t border-[#1B3A5B]/8 pt-[22px]">
                <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">Résultat</span>
                <span className="font-[family-name:var(--font-newsreader)] text-[36px] leading-[1.15] text-[#C2703D]">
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
