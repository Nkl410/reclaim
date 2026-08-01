import Hero from "@/components/hero";
import ProblemSolution from "@/components/problem-solution";
import Proof from "@/components/proof";
import Process from "@/components/process";
import CaseStudies from "@/components/case-studies";
import Faq from "@/components/faq";
import Contact from "@/components/contact";
import SiteInteractions from "@/components/site-interactions";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <Proof />
      <Process />
      <CaseStudies />
      <Faq />
      <Contact />
      <SiteInteractions />
    </>
  );
}
