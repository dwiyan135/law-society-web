import { AnniversaryBanner } from "@/features/homepage/anniversary/anniversary-banner";
import { CareerBanner } from "@/features/homepage/career/career-banner";
import { Hero } from "@/features/homepage/hero/hero";
import { LegalSupport } from "@/features/homepage/legal-support/legal-support";
import { RoadTo2027 } from "@/features/homepage/roadmap/road-to-2027";
import { StatutoryFunctions } from "@/features/homepage/functions/statutory-functions";
import { NewsCarousel } from "@/features/news/components/news-carousel";
import { Footer } from "@/shell/footer/footer";
import { Header } from "@/shell/header/header";

export default function Home() {
  return (
    <main id="top">
      <Header />
      <Hero />
      <StatutoryFunctions />
      <AnniversaryBanner />
      <RoadTo2027 />
      <LegalSupport />
      <NewsCarousel />
      <CareerBanner />
      <Footer />
    </main>
  );
}
