import ContactForm from "./contact-form";

const bullets = ["Audit et chiffrage gratuits", "Aucun engagement de durée", "Garantie de résultat à 60 jours"];

function Check() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3fa9f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-cover bg-center px-5 pt-16 pb-14 font-[family-name:var(--font-body)] text-[#efe7d6] sm:px-8 md:px-16 md:pt-24 md:pb-[88px]"
      style={{ backgroundImage: "url('/assets/contact-bg.png')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,20,38,0.18),rgba(6,20,38,0.32))]" />
      <div
        className="rc-contact-grid relative z-[1] mx-auto grid max-w-[1180px] items-start gap-10 md:gap-16"
        style={{ gridTemplateColumns: "1fr 1fr" }}
      >
        <div className="flex flex-col gap-5">
          <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#3fa9f5] uppercase">
            Contact
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 text-balance font-[family-name:var(--font-heading)] text-[28px] leading-[1.2] font-bold tracking-[-0.01em] text-[#f7f0e0] sm:text-[32px] md:text-[38px] md:leading-[1.18]"
          >
            Atteignez votre <em className="font-extrabold text-[#3fa9f5] not-italic">plein potentiel.</em>
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[480px] text-pretty text-base leading-[1.65] text-[#efe7d6]/72"
          >
            Quelle tâche vous coûte le plus de temps ? On revient sous 24 heures ouvrées avec un chiffrage clair,
            en heures et en euros, à vous, avec ou sans nous.
          </p>
          <div data-reveal style={{ transitionDelay: "0.16s" }} className="mt-2 flex flex-col gap-3.5">
            {bullets.map((b) => (
              <div key={b} className="flex items-center gap-3">
                <Check />
                <span className="text-[15.5px] text-[#efe7d6]/85">{b}</span>
              </div>
            ))}
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
