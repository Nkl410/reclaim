const cards = [
  {
    factor: "0.045",
    delay: "0.05s",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3fa9f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
    ),
    title: "Des heures rendues, pas promises",
    body: "Chaque automatisation est mesurée en heures économisées : 47 heures par mois en moyenne, sur nos 14 clients.",
  },
  {
    factor: "-0.04",
    delay: "0.12s",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3fa9f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.5-2 5-2 5s3.5-.5 5-2c.7-.7.7-1.9 0-2.6-.7-.7-2.3-.9-3 -.4z" />
        <path d="M14.5 5.5c2.5-2.5 7-3 7-3s-.5 4.5-3 7L11 17 7 13l7.5-7.5z" />
        <path d="M9.5 11.5L6 10.5l2.5-2.5M12.5 14.5l1 3.5 2.5-2.5" />
      </svg>
    ),
    title: "Livré en 3 semaines, pas en 6 mois",
    body: "18 jours en moyenne entre la signature et la première automatisation en production, testée sur vos vrais dossiers.",
  },
  {
    factor: "0.045",
    delay: "0.19s",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3fa9f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="5" cy="6" r="2.5" />
        <circle cx="19" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path d="M7.5 6h9M6.2 8.2l4.5 7.6M17.8 8.2l-4.5 7.6" />
      </svg>
    ),
    title: "Sur mesure, sans rien casser",
    body: "On automatise dans vos outils existants (boîte mail, CRM, logiciel métier), sans rien changer à vos habitudes de travail.",
  },
  {
    factor: "0.045",
    delay: "0.1s",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3fa9f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 11.5V5.5a1.5 1.5 0 013 0V10m0-4.5v-1a1.5 1.5 0 013 0V10m0-3.5a1.5 1.5 0 013 0V11m0-.5a1.5 1.5 0 013 0v4.5c0 4-2.8 7-7 7-3.5 0-5.5-1.8-6.5-4.5l-1.6-4.3a1.4 1.4 0 012.5-1.2l1.6 2.5" />
      </svg>
    ),
    title: "Un humain garde la main",
    body: "Chaque process a un seuil de confiance que vous fixez. En dessous, le dossier part vers une personne au lieu d'être traité.",
  },
  {
    factor: "-0.04",
    delay: "0.17s",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3fa9f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="7.5" cy="16.5" r="3.5" />
        <path d="M10.5 13.5L21 3M16 4l4 4M13 7l3 3" />
      </svg>
    ),
    title: "Vous restez propriétaire",
    body: "Le code, les comptes et les accès sont à votre nom. Notre suivi est optionnel et vous pouvez partir avec l'ensemble.",
  },
  {
    factor: "0.045",
    delay: "0.24s",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3fa9f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4.5" />
      </svg>
    ),
    title: "Garantie sur le résultat",
    body: "Si l'automatisation ne tient pas son objectif d'heures à 60 jours, on continue de travailler dessus sans facturer.",
  },
];

export default function Proof() {
  return (
    <section
      data-plx-section
      className="rc-plx-bg relative overflow-hidden bg-cover bg-center px-5 pt-16 pb-16 font-[family-name:var(--font-body)] text-[#efe7d6] sm:px-8 md:px-16 md:pt-[88px] md:pb-24"
      style={{ backgroundImage: "url('/assets/proof-bg.png')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.08),rgba(0,0,0,0.22))]" />
      <div className="relative z-[1] mx-auto max-w-[1180px]">
        <span data-reveal className="mb-5 block text-[13px] font-semibold tracking-[0.16em] text-[#3fa9f5] uppercase">
          Avantages
        </span>
        <h2
          data-reveal
          style={{ transitionDelay: "0.08s" }}
          className="m-0 max-w-[720px] text-balance font-[family-name:var(--font-heading)] text-[28px] leading-[1.2] font-bold tracking-[-0.01em] text-[#f7f0e0] sm:text-[34px] md:text-[40px] md:leading-[1.15]"
        >
          Pourquoi <em className="font-extrabold text-[#3fa9f5] not-italic">Reclaim ?</em>
        </h2>
        <div
          className="mt-9 grid items-stretch gap-4 sm:gap-5 md:mt-12"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}
        >
          {cards.map((card) => (
            <div key={card.title} data-plx={card.factor} className="flex will-change-transform">
              <div
                data-reveal
                style={{ transitionDelay: card.delay }}
                className="flex flex-1 flex-col gap-3.5 rounded-[10px] border border-white/10 bg-[#122842]/55 p-6 px-6 backdrop-blur-[10px] sm:p-7 sm:px-7"
              >
                {card.icon}
                <h3 className="mt-1.5 mb-0 font-[family-name:var(--font-heading)] text-[19px] leading-[1.25] font-semibold text-[#f2ead9]">
                  {card.title}
                </h3>
                <p className="m-0 text-pretty text-[15px] leading-[1.6] text-[#efe7d6]/68">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
