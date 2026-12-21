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
import { homeSchema } from "@/lib/schema";

export default function Page() {
  return (
    <MotionRoot>
      <JsonLd data={homeSchema()} />
      <Nav />
      <main>
        <Hero />
        <Opportunity />
        <How />
        <Features />
        <Products />
        <Clock />
        <div className="light">
          <Why />
          <Faq />
          <Arc />
        </div>
      </main>
      <Footer />
    </MotionRoot>
  );
}
