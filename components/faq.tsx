import Image from "next/image";

const faqs = [
  {
    q: "Combien ça coûte ?",
    a: "Chaque projet est sur mesure. On commence par un audit gratuit qui chiffre le temps récupérable, puis vous recevez un devis clair, sans engagement.",
  },
  {
    q: "Nos données sortent de l'entreprise ?",
    a: "Non. Vos données sont traitées sur vos serveurs et restent chez vous. Aucune n'est envoyée à une IA externe.",
  },
  {
    q: "Il faut changer nos logiciels ?",
    a: "Non. Nos automatisations s'intègrent à vos outils actuels, et on forme vos équipes dès la mise en place.",
  },
  {
    q: "On est trop petits ?",
    a: "Non. Qu'il s'agisse d'une tâche isolée ou d'un process complet : s'il vous coûte du temps, il y a de la valeur à récupérer.",
  },
  {
    q: "Combien de temps avant de voir un résultat ?",
    a: "L'audit prend 45 minutes. Selon la complexité, la mise en place prend de quelques jours à quelques semaines. Le gain est visible dès la mise en production.",
  },
  {
    q: "Qui maintient l'automatisation ensuite ?",
    a: "Nous. Le suivi est inclus : un interlocuteur dédié, et on ajuste tant que les résultats ne sont pas là.",
  },
  {
    q: "Et si l'IA se trompe ?",
    a: "Nos automatisations incluent des points de validation humaine là où ça compte. Un humain garde toujours la main sur les décisions sensibles.",
  },
  {
    q: "Et si ça ne marche pas ?",
    a: "On teste l'automatisation sur vos vrais dossiers avant la mise en production, et on garantit le résultat.",
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      data-rope-section
      className="border-t border-[#1B3A5B]/12 bg-white px-5 pt-14 pb-14 font-[family-name:var(--font-body)] text-[#1d2d40] sm:px-8 md:px-16 md:pt-20 md:pb-[88px]"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-start justify-between gap-12">
          <div className="flex flex-col items-start gap-5">
            <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#0369a1] uppercase">
              FAQ
            </span>
            <h2
              data-reveal
              style={{ transitionDelay: "0.08s" }}
              className="m-0 max-w-[780px] text-balance font-[family-name:var(--font-heading)] text-[28px] leading-[1.2] font-bold tracking-[-0.01em] text-[#1B3A5B] sm:text-[34px] md:text-[40px] md:leading-[1.15]"
            >
              Objections. <em className="font-extrabold text-[#0369a1] not-italic">Vos questions, avant de signer.</em>
            </h2>
          </div>
          <Image
            {...{ "data-rope-plx": "" }}
          src="/assets/robot-rope2.png"
            alt="Robot en bois qui grimpe à une corde, style gravure"
            width={380}
            height={380}
            className="rc-robot-col rc-robot-img mt-[-128px] h-auto w-[380px] flex-shrink-0 will-change-transform mix-blend-multiply"
          />
        </div>

        <div className="rc-faq-grid mt-9 grid gap-x-16 gap-y-0 md:mt-12" style={{ gridTemplateColumns: "1fr 1fr" }}>
          {faqs.map((item, i) => (
            <div
              key={item.q}
              data-reveal
              style={{ transitionDelay: `${i * 0.05}s` }}
              className="rc-faq border-b border-[#1B3A5B]/12"
            >
              <button
                type="button"
                className="rc-faq-btn flex w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-5 text-left font-[inherit]"
                aria-expanded="false"
              >
                <span className="rc-q font-[family-name:var(--font-heading)] text-[19px] font-semibold leading-[1.3] text-[#1B3A5B] transition-colors duration-300">
                  {item.q}
                </span>
                <svg
                  className="rc-chev flex-shrink-0"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0369a1"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div className="rc-a">
                <div>
                  <p className="m-0 text-pretty py-0 pr-10 pb-5 pl-0 text-[15px] leading-[1.6] text-[#1B3A5B]/70">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
