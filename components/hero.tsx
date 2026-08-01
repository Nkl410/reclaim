import Image from "next/image";
import Nav from "./nav";

const logos = [
  { name: "Nordex", className: "font-[family-name:var(--font-instrument)] text-xl font-semibold tracking-[0.02em]" },
  { name: "Altaris", className: "font-[family-name:var(--font-newsreader)] text-[22px] font-medium" },
  { name: "Meridiem", className: "font-[family-name:var(--font-newsreader)] text-[22px] italic" },
  { name: "Cartesia", className: "font-[family-name:var(--font-instrument)] text-[17px] font-medium tracking-[0.24em] uppercase" },
  { name: "voltage", className: "font-[family-name:var(--font-instrument)] text-xl font-semibold tracking-[-0.01em]" },
];

export default function Hero() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden font-[family-name:var(--font-instrument)] text-[#efe7d6]">
      <Image
        src="/assets/hero-bg.jpeg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[right_center]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(13,32,53,0.88)_0%,rgba(13,32,53,0.62)_42%,rgba(13,32,53,0.18)_68%,rgba(13,32,53,0.05)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-[linear-gradient(to_top,rgba(11,26,43,0.85),rgba(11,26,43,0))]" />

      <div className="relative z-[2]">
        <Nav />
      </div>

      <div className="relative z-[2] mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-16 pt-12 pb-8">
        <div className="flex max-w-[720px] flex-col items-start text-left">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#efe7d6]/35 bg-[#0d2035]/35 px-5 py-[9px] text-[13px] font-medium tracking-[0.14em] text-[#efe7d6]/85 uppercase backdrop-blur-[4px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d98e4a]" />
            N&apos;importe quel secteur, n&apos;importe quelle tâche
          </div>
          <h1 className="mt-[34px] font-[family-name:var(--font-newsreader)] text-[92px] leading-[1.02] font-normal tracking-[-0.015em] text-[#f7f0e0] text-balance">
            On vous rend <em className="font-normal text-[#e8bd8a] italic">votre temps</em>.
          </h1>
          <p className="mt-[30px] max-w-[560px] text-[19px] leading-[1.65] font-normal text-[#efe7d6]/82 text-pretty">
            Quel que soit votre secteur, Reclaim automatise vos tâches — de la relance client la plus simple aux
            calculs financiers les plus complexes — pour que vos équipes se concentrent sur ce qui fait vraiment
            avancer votre entreprise.
          </p>
          <div className="mt-[42px] flex flex-col items-start gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#f5eedd] px-[34px] py-[17px] text-base font-semibold tracking-[0.01em] text-[#14304d] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-px hover:bg-white hover:text-[#0d2035]"
            >
              Demander un devis gratuit{" "}
              <span className="font-[family-name:var(--font-newsreader)] text-[19px] leading-none">→</span>
            </a>
            <span className="text-sm tracking-[0.02em] text-[#efe7d6]/60">
              Réponse sous 24 h · Sans engagement
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-[2] mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-16 pb-10">
        <span className="text-xs font-medium tracking-[0.2em] text-[#efe7d6]/50 uppercase">
          Ils nous font confiance
        </span>
        <div className="flex flex-wrap items-baseline gap-14 text-[#efe7d6]/62">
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
