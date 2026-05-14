import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ExperiencesIntro } from "@/components/experiences/ExperiencesIntro";
import { ExperiencesGrid } from "@/components/experiences/ExperiencesGrid";
import { ExperiencesQuote } from "@/components/experiences/ExperiencesQuote";
import { ExperiencesStories } from "@/components/experiences/ExperiencesStories";
import { ExperiencesMarquee } from "@/components/experiences/ExperiencesMarquee";
import { AboutCta } from "@/components/about/AboutCta";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Cinematic moments composed by the Sunday Pure atelier — quiet thresholds, tactile gestures, and choreographed silences from twelve seasons of private journeys.",
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Experiences" },
        ]}
        eyebrow="The Experiences Atlas · Twelve Seasons"
        title={
          <>
            Cinematic{" "}
            <span className="font-serif italic text-mustard-200">
              moments,
            </span>{" "}
            carried home.
          </>
        }
        description="Not a gallery — an archive. Each frame composed by a curator, kept by a patron, and shared only with permission. Welcome to the slow theatre of the atelier."
        image="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=85"
      />
      <ExperiencesIntro />
      <ExperiencesGrid />
      <ExperiencesQuote />
      <ExperiencesStories />
      <ExperiencesMarquee />
      <AboutCta />
    </>
  );
}
