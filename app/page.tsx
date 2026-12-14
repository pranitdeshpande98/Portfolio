import Hero from "@/components/Hero";
import Evals from "@/components/Evals";
import Projects from "@/components/Projects";
import Principles from "@/components/Principles";
import Systems from "@/components/Systems";
import AskBox from "@/components/AskBox";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <main className="mx-auto max-w-page px-6 md:px-10">
        <Evals />
        <Projects />
        <Principles />
        <Systems />
        <AskBox />
      </main>
      <Contact />
    </>
  );
}
