import Link from "next/link";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[#14304d] px-5 pt-10 pb-20 text-[#efe7d6] sm:px-8 md:px-16">
      <div className="mx-auto max-w-[760px]">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 text-[13.5px] font-medium text-[#efe7d6]/60 transition-colors hover:text-white"
        >
          ← Retour à l&apos;accueil
        </Link>
        <h1 className="mt-8 font-[family-name:var(--font-heading)] text-[32px] leading-[1.15] font-bold tracking-[-0.01em] text-[#f7f0e0] sm:text-[40px]">
          {title}
        </h1>
        <p className="mt-3 text-[13px] tracking-[0.04em] text-[#efe7d6]/45">Dernière mise à jour : {updated}</p>
        <div className="mt-10 flex flex-col gap-8 text-[15px] leading-[1.7] text-[#efe7d6]/80 [&_h2]:mt-2 [&_h2]:font-[family-name:var(--font-heading)] [&_h2]:text-[19px] [&_h2]:font-bold [&_h2]:text-[#f2ead9] [&_p]:m-0 [&_ul]:m-0 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5 [&_li]:list-disc [&_a]:text-[#8ecdfb] [&_a]:underline [&_a]:underline-offset-[3px]">
          {children}
        </div>
      </div>
    </div>
  );
}
