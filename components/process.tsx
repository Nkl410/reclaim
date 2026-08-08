import Image from "next/image";

const steps = [
  {
    num: "01",
    label: "Étape 1",
    title: "Audit",
    when: "Semaine 1",
    tagline: "On cartographie votre fonctionnement réel.",
    body: "45 minutes d'appel avec vos équipes. On identifie vos tâches répétitives et vos outils, et on chiffre le gain en heures.",
    bullets: [
      "Appel de 45 minutes avec vos équipes",
      "Cartographie de vos tâches et de vos outils",
      "Chiffrage du gain en heures, sans engagement",
    ],
    panelLabel: "La cartographie de vos outils",
    panelCaption: "Vos outils, vos tâches et vos données, reliés en une carte vivante, pas une photo figée.",
  },
  {
    num: "02",
    label: "Étape 2",
    title: "Construction",
    when: "Semaines 2 à 4",
    tagline: "L'automatisation, directement dans vos outils.",
    body: "On développe l'automatisation IA, on la connecte à vos outils existants et on la teste sur vos vrais dossiers avant la mise en production.",
    bullets: [
      "Développement de l'automatisation IA",
      "Connexion à vos outils existants, sans rien casser",
      "Tests sur vos vrais dossiers avant la mise en production",
    ],
    panelLabel: "Déploiement en cours",
    panelCaption: "Testé sur vos dossiers réels avant la mise en production. Jamais à l'aveugle.",
  },
  {
    num: "03",
    label: "Étape 3",
    title: "Suivi",
    when: "Ensuite, chaque mois",
    tagline: "Le résultat, mesuré et garanti dans la durée.",
    body: "Un rapport mensuel des heures récupérées. On ajuste tant que le chiffre ne bouge pas dans le bon sens.",
    bullets: [
      "Rapport mensuel des heures récupérées",
      "Ajustements tant que le résultat n'est pas là",
      "Garantie de résultat à 60 jours",
    ],
    panelLabel: "Les heures récupérées, dans le temps",
    panelCaption: "Le premier chiffrage est gratuit. Les heures récupérées sont mesurées et rapportées chaque mois.",
  },
];

function Panel({ label, caption, children }: { label: string; caption: string; children: React.ReactNode }) {
  return (
    <div className="rc-step-panel flex w-[240px] flex-shrink-0 flex-col gap-3">
      <span className="text-[10px] font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">{label}</span>
      <div className="rounded-[16px] border border-[#0369a1]/16 bg-[#eff8ff] p-5">
        {children}
        <p className="mt-3 border-t border-[#0369a1]/12 pt-3 text-[12px] leading-[1.5] text-[#1B3A5B]/55">{caption}</p>
      </div>
    </div>
  );
}

function MappingDiagram() {
  const nodes = [
    { x: 34, y: 20, label: "Email", above: true },
    { x: 18, y: 72, label: "CRM", above: false },
    { x: 40, y: 124, label: "Facturation", above: false },
    { x: 95, y: 130, label: "Comptabilité", above: false },
    { x: 112, y: 14, label: "Outil métier", above: true },
  ];
  const center = { x: 170, y: 74 };
  return (
    <svg width="100%" height="auto" viewBox="0 0 220 150" fill="none" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      {nodes.map((n) => (
        <path
          key={n.label}
          d={`M${n.x} ${n.y} Q ${(n.x + center.x) / 2} ${(n.y + center.y) / 2 - 18} ${center.x} ${center.y}`}
          stroke="#1B3A5B"
          strokeOpacity={0.16}
          strokeWidth={1.2}
        />
      ))}
      {nodes.map((n) => (
        <g key={`${n.label}-node`}>
          <circle cx={n.x} cy={n.y} r={4} fill="#fafcff" stroke="#1B3A5B" strokeOpacity={0.35} strokeWidth={1.3} />
          <text
            x={n.x}
            y={n.above ? n.y - 10 : n.y + 15}
            fontSize="8.5"
            fill="#1B3A5B"
            fillOpacity={0.55}
            textAnchor="middle"
          >
            {n.label}
          </text>
        </g>
      ))}
      <circle cx={center.x} cy={center.y} r={9} fill="#0369a1" />
      <text x={center.x} y={center.y + 24} fontSize="9.5" fontWeight={700} fill="#0369a1" textAnchor="middle">
        Reclaim
      </text>
    </svg>
  );
}

function MiniTrend() {
  return (
    <svg width="100%" height="auto" viewBox="0 0 160 100" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <line x1="6" y1="86" x2="154" y2="86" stroke="#1B3A5B" strokeOpacity={0.12} strokeWidth={1} />
      <path d="M10 86 L10 78 Q 80 68 150 52 L150 86 Z" fill="#0369a1" fillOpacity={0.1} stroke="none" />
      <path
        d="M10 78 Q 80 68 150 52"
        fill="none"
        stroke="#0369a1"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="4 4"
      />
      <circle cx={150} cy={52} r={5} fill="#fafcff" stroke="#0369a1" strokeWidth={2} />
    </svg>
  );
}

function ValueChart() {
  return (
    <>
      <svg width="100%" height="auto" viewBox="0 0 220 110" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
        <line x1="6" y1="94" x2="214" y2="94" stroke="#1B3A5B" strokeOpacity={0.12} strokeWidth={1} />
        <line x1="110" y1="14" x2="110" y2="94" stroke="#1B3A5B" strokeOpacity={0.14} strokeWidth={1} strokeDasharray="3 3" />
        <path d="M10 94 L10 76 Q 60 66 110 50 Q 165 32 210 16 L210 94 Z" fill="#0369a1" fillOpacity={0.1} stroke="none" />
        <path
          d="M10 76 Q 60 66 110 50 Q 165 32 210 16"
          fill="none"
          stroke="#0369a1"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={10} cy={76} r={3.5} fill="#0369a1" />
        <circle cx={110} cy={50} r={5} fill="#0369a1" stroke="#eff8ff" strokeWidth={2} />
        <circle cx={210} cy={16} r={3.5} fill="#0369a1" fillOpacity={0.5} />
      </svg>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="flex flex-col">
          <span className="font-[family-name:var(--font-heading)] text-[12px] font-bold text-[#0369a1]">Semaine 1</span>
          <span className="mt-0.5 text-[10.5px] leading-[1.35] text-[#1B3A5B]/50">Audit</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-[family-name:var(--font-heading)] text-[12px] font-bold text-[#0369a1]">Semaines 2 à 4</span>
          <span className="mt-0.5 text-[10.5px] leading-[1.35] text-[#1B3A5B]/50">Construction</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-[family-name:var(--font-heading)] text-[12px] font-bold text-[#0369a1]">Chaque mois</span>
          <span className="mt-0.5 text-[10.5px] leading-[1.35] text-[#1B3A5B]/50">+47h récupérées</span>
        </div>
      </div>
    </>
  );
}

export default function Process() {
  return (
    <section id="methode" className="bg-white px-5 pt-14 pb-14 font-[family-name:var(--font-body)] text-[#1d2d40] sm:px-8 md:px-16 md:pt-20 md:pb-[88px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-start gap-5">
          <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#0369a1] uppercase">
            Le process
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[760px] text-balance font-[family-name:var(--font-heading)] text-[28px] leading-[1.2] font-bold tracking-[-0.01em] text-[#1B3A5B] sm:text-[34px] md:text-[40px] md:leading-[1.15]"
          >
            Automatisez, gagnez, <em className="font-extrabold text-[#0369a1] not-italic">respirez.</em>
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: "0.16s" }}
            className="m-0 max-w-[560px] text-pretty text-base leading-[1.6] text-[#1d2d40]/70 sm:text-lg"
          >
            Le premier chiffrage est gratuit, sans engagement.
          </p>
        </div>

        <div className="mt-9 flex items-start gap-[120px] md:mt-12">
          <div data-steps-track className="relative max-w-[880px] flex-1">
            <div className="absolute top-[35px] bottom-[45px] left-[7px] hidden w-[2px] bg-[#1B3A5B]/10 sm:block" />
            <div
              data-steps-fill
              className="absolute top-[35px] left-[7px] hidden h-0 w-[2px] bg-[#0369a1] transition-[height] duration-[250ms] ease-out sm:block"
            />
            <div className="flex flex-col gap-6 sm:gap-8">
              {steps.map((step, i) => (
                <div key={step.num} className="rc-step flex items-start gap-3 sm:gap-[34px]">
                  <div className="relative hidden w-[22px] flex-shrink-0 sm:block">
                    <span className="rc-node absolute top-7 left-px h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[#ddd5c7] shadow-[0_0_0_1px_rgba(27,58,91,0.1)]" />
                  </div>
                  <div className="hidden w-16 flex-shrink-0 justify-center sm:flex">
                    <span className="rc-num py-3 font-[family-name:var(--font-heading)] text-[38px] leading-none font-bold text-[#1B3A5B]/30">
                      {step.num}
                    </span>
                  </div>
                  <div className="rc-card flex flex-1 flex-col gap-2.5 rounded-[10px] border border-[#0369a1]/16 bg-[linear-gradient(165deg,#eff8ff,#fafcff)] p-5 px-5 shadow-[0_10px_30px_rgba(22,40,60,0.05)] sm:p-7 sm:px-8">
                    <div className="flex items-start justify-between gap-4 md:gap-8">
                      <div className="flex flex-1 flex-col gap-3">
                        <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">
                          {step.label}
                        </span>
                        <div className="flex items-baseline gap-3">
                          <span className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[#1B3A5B] sm:hidden">
                            {step.num}
                          </span>
                          <span className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[#1B3A5B]">
                            {step.title}
                          </span>
                          <span className="text-[12px] tracking-[0.04em] text-[#1B3A5B]/45">{step.when}</span>
                        </div>
                        <h3 className="rc-step-title m-0 font-[family-name:var(--font-heading)] text-[18px] leading-[1.3] font-bold text-[#1B3A5B] sm:text-[21px] sm:leading-[1.28]">
                          {step.tagline}
                        </h3>
                        <p className="m-0 max-w-[500px] text-pretty text-[15px] leading-[1.6] text-[#1B3A5B]/60">
                          {step.body}
                        </p>
                        <ul className="mt-1 flex flex-col gap-2">
                          {step.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#1B3A5B]/75">
                              <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0369a1]" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Panel label={step.panelLabel} caption={step.panelCaption}>
                        {i === 0 && <MappingDiagram />}
                        {i === 1 && <MiniTrend />}
                        {i === 2 && <ValueChart />}
                      </Panel>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rc-robot-col mt-[-140px] w-80 flex-shrink-0 justify-center">
            <Image
              {...{ "data-robot-plx": "" }}
              src="/assets/robot-dive2.png"
              alt="Robot en bois qui plonge, style gravure"
              width={320}
              height={320}
              className="rc-robot-img h-auto w-full will-change-transform mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
