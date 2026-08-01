import Image from "next/image";

const steps = [
  {
    num: "01",
    label: "Étape 1",
    title: "Audit",
    body: "45 minutes d'appel. On cartographie vos tâches répétitives et on chiffre le gain en heures. Le document est à vous, même si vous ne donnez pas suite.",
    when: "Semaine 1",
  },
  {
    num: "02",
    label: "Étape 2",
    title: "Construction",
    body: "On développe l'automatisation, on la branche à vos outils et on la teste sur vos vrais dossiers avant de la lâcher en production.",
    when: "Semaines 2 à 4",
  },
  {
    num: "03",
    label: "Étape 3",
    title: "Suivi",
    body: "Un rapport mensuel des heures récupérées. On ajuste tant que le chiffre ne bouge pas dans le bon sens.",
    when: "Ensuite, chaque mois",
  },
];

export default function Process() {
  return (
    <section className="bg-white px-16 pt-[130px] pb-[150px] font-[family-name:var(--font-instrument)] text-[#1d2d40]">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-start gap-5">
          <span data-reveal className="text-[13px] font-semibold tracking-[0.16em] text-[#C2703D] uppercase">
            Le process
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: "0.08s" }}
            className="m-0 max-w-[760px] text-balance font-[family-name:var(--font-newsreader)] text-[52px] leading-[1.12] font-normal tracking-[-0.01em] text-[#1B3A5B]"
          >
            Trois étapes, et le premier chiffrage <em className="text-[#C2703D] italic">est gratuit</em>.
          </h2>
        </div>

        <div className="mt-[84px] flex items-start gap-[120px]">
          <div data-steps-track className="relative max-w-[880px] flex-1">
            <div className="absolute top-[35px] bottom-[45px] left-[7px] w-[2px] bg-[#1B3A5B]/10" />
            <div
              data-steps-fill
              className="absolute top-[35px] left-[7px] h-0 w-[2px] bg-[#C2703D] transition-[height] duration-[250ms] ease-out"
            />
            <div className="flex flex-col gap-10">
              {steps.map((step) => (
                <div key={step.num} className="rc-step flex items-start gap-[34px]">
                  <div className="relative w-[22px] flex-shrink-0">
                    <span className="rc-node absolute top-7 left-px h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[#ddd5c7] shadow-[0_0_0_1px_rgba(27,58,91,0.1)]" />
                  </div>
                  <div className="flex w-16 flex-shrink-0 justify-center">
                    <span className="rc-num py-3 font-[family-name:var(--font-newsreader)] text-[46px] leading-none text-[#1B3A5B]/30">
                      {step.num}
                    </span>
                  </div>
                  <div className="rc-card flex flex-1 flex-col gap-3 rounded-[10px] border border-[#C2703D]/16 bg-[linear-gradient(165deg,#fdf6ec,#fcfaf5)] p-9 px-10 shadow-[0_10px_30px_rgba(22,40,60,0.05)]">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#1B3A5B]/40 uppercase">
                      {step.label}
                    </span>
                    <h3 className="rc-step-title m-0 font-[family-name:var(--font-newsreader)] text-[27px] leading-[1.25] font-normal text-[#1B3A5B]">
                      {step.title}
                    </h3>
                    <p className="m-0 max-w-[560px] text-pretty text-[15.5px] leading-[1.65] text-[#1B3A5B]/60">
                      {step.body}
                    </p>
                    <div className="mt-2.5 border-t border-[#1B3A5B]/8 pt-4 text-[13px] tracking-[0.04em] text-[#1B3A5B]/45">
                      {step.when}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rc-robot-col mt-[-140px] w-80 flex-shrink-0 justify-center">
            <Image
              {...{ "data-robot-plx": "" }}
              src="/assets/robot-dive2.png"
              alt="Robot en bois qui plonge, style gravure"
              width={320}
              height={320}
              className="rc-robot-img h-auto w-full will-change-transform mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
