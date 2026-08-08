import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Méthode", href: "#methode" },
  { label: "Cas clients", href: "#cas-clients" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const legalLinks = [
  { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
  { label: "Mentions légales", href: "/mentions-legales" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b1a2c] px-5 pt-12 pb-8 text-[#efe7d6] sm:px-8 md:px-16">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-[320px] flex-col gap-3">
          <a href="#" className="w-fit font-[family-name:var(--font-heading)] text-[22px] font-bold text-[#f5eedd]">
            Reclaim<span className="text-[#3fa9f5]">.</span>
          </a>
          <p className="m-0 text-[14px] leading-[1.6] text-[#efe7d6]/60">
            Nous utilisons l&apos;intelligence artificielle pour automatiser vos tâches répétitives et vous rendre
            votre temps.
          </p>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="mt-1 w-fit text-[13.5px] font-medium text-[#efe7d6]/70 transition-colors hover:text-white"
          >
            LinkedIn
          </a>
        </div>

        <nav className="flex flex-col gap-2.5 text-[14px]">
          <span className="mb-1 text-[11px] font-semibold tracking-[0.14em] text-[#efe7d6]/40 uppercase">
            Navigation
          </span>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="w-fit text-[#efe7d6]/70 transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2.5 text-[14px]">
          <span className="mb-1 text-[11px] font-semibold tracking-[0.14em] text-[#efe7d6]/40 uppercase">Légal</span>
          {legalLinks.map((link) => (
            <Link key={link.label} href={link.href} className="w-fit text-[#efe7d6]/70 transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1180px] border-t border-white/10 pt-6">
        <span className="text-[12.5px] text-[#efe7d6]/45">
          Reclaim. Tous droits réservés. © {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
