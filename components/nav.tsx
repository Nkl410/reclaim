export default function Nav() {
  const links = ["Services", "Méthode", "Cas clients", "Contact"];
  return (
    <nav className="relative z-[2] flex flex-wrap items-center justify-between gap-10 px-16 py-[34px]">
      <a
        href="#"
        className="whitespace-nowrap font-[family-name:var(--font-newsreader)] text-[27px] font-medium tracking-[0.01em] text-[#f5eedd]"
      >
        Reclaim<span className="text-[#d98e4a]">.</span>
      </a>
      <div className="flex items-center gap-[clamp(18px,3vw,40px)] text-sm font-medium tracking-[0.12em] uppercase">
        {links.map((label) => (
          <a
            key={label}
            href="#"
            className="whitespace-nowrap text-[#efe7d6]/75 transition-colors hover:text-white"
          >
            {label}
          </a>
        ))}
      </div>
      <a
        href="#"
        className="whitespace-nowrap rounded-full border border-[#efe7d6]/40 px-[22px] py-[10px] text-sm font-semibold tracking-[0.1em] text-[#f5eedd] uppercase transition-colors hover:border-[#f5eedd] hover:bg-[#efe7d6]/8"
      >
        Parler à un expert
      </a>
    </nav>
  );
}
