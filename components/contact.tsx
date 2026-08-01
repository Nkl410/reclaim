import ContactForm from "./contact-form";

const bullets = ["Audit et chiffrage gratuits", "Aucun engagement de durée", "Garantie de résultat à 60 jours"];

function Check() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d98e4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-cover bg-center px-16 pt-[140px] pb-[150px] font-[family-name:var(--font-instrument)] text-[#efe7d6]"
      style={{ backgroundImage: "url('/assets/contact-bg.png')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,20,38,0.35),rgba(6,20,38,0.55))]" />
      <div
        className="rc-contact-grid relative z-[1] mx-auto grid max-w-[1180px] items-start gap-20"
        style={{ gridTemplateColumns: "1fr 1fr" }}
      >
        <div className="flex flex-col gap-[26px]">
          <h2
            data-reveal
            className="m-0 text-balance font-[family-name:var(--font-newsreader)] text-[50px] leading-[1.14] font-normal tracking-[-0.01em] text-[#f7f0e0]"
          >
            Dites-nous quelle tâche <em className="text-[#e8bd8a] italic">vous coûte le plus de temps</em>.
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[480px] text-pretty text-base leading-[1.7] text-[#efe7d6]/72"
          >
            On revient sous 24 heures ouvrées avec un créneau de 45 minutes. À la fin de l&apos;appel, vous avez le
            chiffrage en heures et en euros. Il est à vous, avec ou sans nous.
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
