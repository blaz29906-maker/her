import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { GlowStrip } from "@/components/ui/GlowStrip";
import { cvData } from "@/data/cv";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-accent-glow/30 selection:text-white">
      <CommandPalette />

      {/* 3D Hero Section */}
      <Hero />

      {/* Narrative Sections */}
      <div className="relative z-10 space-y-24 pb-24">

        {/* Experience with Marquee separator */}
        <div className="relative">
          <div className="absolute top-0 w-full opacity-30">
            <GlowStrip items={cvData.skills} direction="left" />
          </div>
          <div className="pt-24">
            <Experience />
          </div>
        </div>

        <Education />

        {/* Skills with Marquee separator */}
        <div className="relative">
          <div className="absolute top-0 w-full opacity-30">
            <GlowStrip items={["Data Analysis", "Precise Records", "Leadership", "Financial Planning"]} direction="right" />
          </div>
          <div className="pt-24">
            <Skills />
          </div>
        </div>

        <Contact />
      </div>
    </main>
  );
}
