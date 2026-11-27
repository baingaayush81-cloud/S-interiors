import HomeHero from "@/components/HomeHero";
import FeaturedProjects from "@/components/FeaturedProjects";
import AboutPreview from "@/components/AboutPreview";
import Philosophy from "@/components/Philosophy";
import ServicesPreview from "@/components/ServicesPreview";
import ProcessPreview from "@/components/ProcessPreview";
import Testimonials from "@/components/Testimonials";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <HomeHero />
      <FeaturedProjects />
      <AboutPreview />
      <Philosophy />
      <ServicesPreview />
      <ProcessPreview />
      <Testimonials />
      <section className="bg-[#232321] px-5 py-24 text-center text-[#f5f1e9] md:py-32">
        <div className="eyebrow text-white/40">Begin a project</div>
        <h2 className="font-display mx-auto mt-5 max-w-4xl text-5xl leading-[.95] md:text-8xl">Let&apos;s Create Something Considered.</h2>
        <Link href="/contact" className="mt-10 inline-block border border-white/30 px-7 py-4 text-[10px] uppercase tracking-[.18em] hover:bg-white hover:text-black">
          Start a Conversation
        </Link>
      </section>
    </>
  );
}