import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JournalFeatured } from "@/components/journal/JournalFeatured";
import { JournalGrid } from "@/components/journal/JournalGrid";
import { blogs } from "@/lib/blogs";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Field notes, atelier essays, and curator dispatches from Sunday Pure — published twice weekly from eight cities.",
};

export default function JournalPage() {
  const featured = blogs.find((b) => b.featured) ?? blogs[0];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "The Journal" }]}
        eyebrow="The Journal · Volume IV · 2025"
        title={
          <>
            Field dispatches, from the{" "}
            <span className="font-serif italic text-mustard-200">
              ground up.
            </span>
          </>
        }
        description="A slow editorial archive composed by our eight curators in residence — published twice weekly, designed for the long route home."
        image="https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?auto=format&fit=crop&w=2200&q=85"
        height="short"
      />
      <JournalFeatured post={featured} />
      <JournalGrid />
    </>
  );
}
