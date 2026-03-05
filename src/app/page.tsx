import { About } from "@/components/About";
import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Process } from "@/components/Process";
// import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Solution from "@/components/Solution";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <Problem />
      <Solution />
      {/* <Projects /> */}
      <Process />
      <About />
      <Services />
      <CTA />
    </div>
  );
}
