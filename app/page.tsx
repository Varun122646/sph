import { Hero } from "@/components/Hero";
import { Destinations } from "@/components/Destinations";
import { Heritage } from "@/components/Heritage";
import { Experiences } from "@/components/Experiences";
import { Editorial } from "@/components/Editorial";
import { Concierges } from "@/components/Concierges";
import { Testimonial } from "@/components/Testimonial";
import { Marquee } from "@/components/Marquee";
import { Concierge } from "@/components/Concierge";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Destinations />
      <Heritage />
      <Marquee />
      <Experiences />
      <Concierges />
      <Editorial />
      <Testimonial />
      <Concierge />
    </>
  );
}
