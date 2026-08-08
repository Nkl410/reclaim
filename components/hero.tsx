import Image from "next/image";
import Nav from "./nav";

const logos = [
  { name: "Nordex", className: "font-[family-name:var(--font-body)] text-xl font-semibold tracking-[0.02em]" },
  { name: "Altaris", className: "font-[family-name:var(--font-heading)] text-[20px] font-semibold" },
  { name: "Meridiem", className: "font-[family-name:var(--font-heading)] text-[20px] font-medium" },
  { name: "Cartesia", className: "font-[family-name:var(--font-body)] text-[17px] font-medium tracking-[0.24em] uppercase" },
  { name: "voltage", className: "font-[family-name:var(--font-body)] text-xl font-semibold tracking-[-0.01em]" },
];

export default function Hero() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden font-[family-name:var(--font-body)] text-[#efe7d6]">
      <Image
        src="/assets/hero-bg.jpeg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center] md:object-[right_center]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[rgba(13,32,53,0.3)] md:bg-[linear-gradient(100deg,rgba(13,32,53,0.44)_0%,rgba(13,32,53,0.28)_42%,rgba(13,32,53,0.08)_68%,rgba(13,32,53,0.02)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-[linear-gradient(to_top,rgba(11,26,43,0.4),rgba(11,26,43,0))]" />

      <div className="relative z-[2]">
        <Nav />
      </div>

      <div className="relative z-[2] mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pt-10 pb-8 sm:px-8 md:px-16 md:pt-12">
        <div className="flex max-w-[720px] flex-col items-start text-left">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#efe7d6]/35 bg-[#0d2035]/35 px-4 py-2 text-[11.5px] font-medium tracking-[0.12em] text-[#efe7d6]/85 uppercase backdrop-blur-[4px] sm:px-5 sm:py-[9px] sm:text-[13px] sm:tracking-[0.14em]">
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#3fa9f5]" />
            Solutions d&apos;automatisation IA, tous secteurs
          </div>
          <h1 className="mt-6 font-[family-name:var(--font-heading)] text-[38px] leading-[1.1] font-bold tracking-[-0.01em] text-[#f7f0e0] text-balance sm:text-[52px] md:text-[68px] md:leading-[1.05] md:tracking-[-0.015em]">
            On vous rend <em className="font-extrabold text-[#3fa9f5] not-italic">votre temps</em>.
          </h1>
          <p className="mt-5 max-w-[540px] text-[16px] leading-[1.6] font-normal text-[#efe7d6]/82 text-pretty sm:text-[18px] md:text-[19px]">
            Nous utilisons l&apos;intelligence artificielle pour automatiser vos tâches répétitives, de la relance
            client aux calculs les plus complexes, et vous rendre un temps précieux.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#f5eedd] px-6 py-3.5 text-[15px] font-semibold tracking-[0.01em] text-[#14304d] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-px hover:bg-white hover:text-[#0d2035] sm:px-[34px] sm:py-[17px] sm:text-base"
            >
              Demander un devis gratuit{" "}
              <span className="font-[family-name:var(--font-heading)] text-[19px] leading-none">→</span>
            </a>
            <span className="text-sm tracking-[0.02em] text-[#efe7d6]/60">
              Réponse sous 24 h · Sans engagement
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-[2] mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 pb-8 sm:px-8 md:px-16 md:pb-10">
        <span className="text-xs font-medium tracking-[0.2em] text-[#efe7d6]/50 uppercase">
          Ils nous font confiance
        </span>
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3 text-[#efe7d6]/62 sm:gap-x-14">
          {logos.map((logo) => (
            <span key={logo.name} className={logo.className}>
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
