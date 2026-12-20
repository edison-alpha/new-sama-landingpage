import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Opportunity } from "@/components/opportunity";
import { How } from "@/components/how";
import { Features } from "@/components/features";
import { Products } from "@/components/products";
import { Why, Faq } from "@/components/trust";
import { Clock, Arc } from "@/components/rhythm";
import { Footer } from "@/components/closing";
import { MotionRoot } from "@/components/motion-root";
import { JsonLd } from "@/components/jsonld";
import { Guides } from "@/components/guides";
import { About } from "@/components/about";
import { homeSchema } from "@/lib/schema";

export default function Page() {
  return (
    <MotionRoot>
      <JsonLd data={homeSchema()} />
      <Nav />
      <main>
        <Hero />
        <Opportunity />
        <About />
        <How />
        <Features />
        <Products />
        <Clock />
        <Why />
        <Faq />
        <Guides />
        <Arc />
      </main>
      <Footer />
    </MotionRoot>
  );
}
