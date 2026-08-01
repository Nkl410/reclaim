import Image from "next/image";

const faqs = [
  {
    q: "Combien ça coûte ?",
    a: "Chaque projet est sur-mesure, donc le prix dépend de vos process et de la complexité à automatiser. On commence toujours par un audit gratuit qui chiffre le temps que vous pouvez récupérer — vous recevez un devis clair ensuite, sans engagement.",
  },
  {
    q: "Nos données sortent de l'entreprise ?",
    a: "Non. Vos données sont traitées directement sur vos serveurs et restent chez vous, et aucune donnée n'est envoyée à une IA externe. La confidentialité est au cœur de notre approche, en particulier pour les secteurs sensibles (juridique, finance).",
  },
  {
    q: "Il faut changer nos logiciels ?",
    a: "Non. On peut créer des logiciels sur-mesure, mais toujours conçus pour s'intégrer à la logique exacte de vos outils actuels. Et on forme vos équipes pour qu'elles soient opérationnelles dès la mise en place.",
  },
  {
    q: "On est trop petits ?",
    a: "Non. On automatise aussi bien une tâche répétitive isolée qu'un process métier complet. Si vous perdez du temps sur du manuel, il y a de la valeur à récupérer, quelle que soit votre taille.",
  },
  {
    q: "Combien de temps avant de voir un résultat ?",
    a: "L'audit prend 45 minutes. Selon la complexité, la mise en place va de quelques jours à quelques semaines. Vous voyez le gain de temps dès la mise en production.",
  },
  {
    q: "Qui maintient l'automatisation ensuite ?",
    a: "Nous. Le suivi est inclus dans le devis : vous gardez un interlocuteur dédié et un accompagnement continu. On ajuste tant que les résultats ne sont pas au rendez-vous.",
  },
  {
    q: "Et si l'IA se trompe ?",
    a: "Nos automatisations intègrent des points de validation humaine là où ça compte. Vos règles métier sont appliquées à chaque fois, et un humain garde le contrôle sur les décisions sensibles — vous n'automatisez jamais à l'aveugle.",
  },
  {
    q: "Et si ça ne marche pas ?",
    a: "On teste l'automatisation sur vos vrais dossiers avant de la mettre en production, et on garantit le résultat. L'audit étant gratuit et sans engagement, vous savez exactement à quoi vous attendre avant de vous lancer.",
  },
];

export default function Faq() {
  return (
    <section
      data-rope-section
      className="border-t border-[#1B3A5B]/12 bg-white px-16 pt-[130px] pb-[150px] font-[family-name:var(--font-instrument)] text-[#1d2d40]"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-start justify-between gap-12">
          <div className="flex flex-col items-start gap-5">
            <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#C2703D] uppercase">
              FAQ
            </span>
            <h2
              data-reveal
              style={{ transitionDelay: "0.08s" }}
              className="m-0 max-w-[780px] text-balance font-[family-name:var(--font-newsreader)] text-[52px] leading-[1.12] font-normal tracking-[-0.01em] text-[#1B3A5B]"
            >
              Objections. <em className="text-[#C2703D] italic">Les questions qu&apos;on nous pose avant de signer.</em>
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

        <div className="rc-faq-grid mt-[72px] grid gap-x-16 gap-y-0" style={{ gridTemplateColumns: "1fr 1fr" }}>
          {faqs.map((item, i) => (
            <div
              key={item.q}
              data-reveal
              style={{ transitionDelay: `${i * 0.05}s` }}
              className="rc-faq border-b border-[#1B3A5B]/12"
            >
              <button
                type="button"
                className="rc-faq-btn flex w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-[26px] text-left font-[inherit]"
                aria-expanded="false"
              >
                <span className="rc-q font-[family-name:var(--font-newsreader)] text-[23px] leading-[1.3] text-[#1B3A5B] transition-colors duration-300">
                  {item.q}
                </span>
                <svg
                  className="rc-chev flex-shrink-0"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C2703D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div className="rc-a">
                <div>
                  <p className="m-0 text-pretty py-0 pr-10 pb-7 pl-0 text-[15.5px] leading-[1.7] text-[#1B3A5B]/62">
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
