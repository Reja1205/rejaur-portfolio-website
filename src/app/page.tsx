import { Header } from "@/components/Header";
import { SecurityLabs } from "@/components/SecurityLabs";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Blog } from "@/components/Blog";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-slate-100 dark:bg-[#06080f]"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgb(99_102_241/0.18),transparent)] dark:bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgb(139_92_246/0.22),transparent)]"
        aria-hidden
      />
      <div className="flex flex-1 flex-col pb-24">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-4 py-8 sm:px-6 sm:py-12">
          <Hero />
          <Stats />
          <SecurityLabs />
          <About />
          <Education />
          <Experience />
          <Skills />
          <Projects />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
