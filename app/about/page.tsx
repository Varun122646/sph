import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { AboutManifesto } from "@/components/about/AboutManifesto";
import { AboutVision } from "@/components/about/AboutVision";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutPhilosophy } from "@/components/about/AboutPhilosophy";
import { AboutTeam } from "@/components/about/AboutTeam";
import { AboutPress } from "@/components/about/AboutPress";
import { AboutCta } from "@/components/about/AboutCta";

export const metadata: Metadata = {
  title: "About the Atelier",
  description:
    "Sunday Pure Holidays — a Mumbai-based holiday house composing customised journeys for FIT and corporate patrons across 59 countries since 2010. Founded by Jyot Jhaveri.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "The Atelier" },
        ]}
        eyebrow="The Atelier · Est. 2010"
        title={
          <>
            A quiet house{" "}
            <span className="font-serif italic text-mustard-200">
              for slow, considered travel.
            </span>
          </>
        }
        description="Sunday Pure Holidays is a private holiday house — founded in Mumbai in 2010, recognised across 59 countries, composing customised journeys for FIT and corporate patrons with affordable, flexible, co-created care."
        image="https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format&fit=crop&w=2200&q=85"
      />
      <AboutManifesto />
      <AboutVision />
      <AboutPhilosophy />
      <AboutValues />
      <AboutTimeline />
      <AboutTeam />
      <AboutPress />
      <AboutCta />
    </>
  );
}
