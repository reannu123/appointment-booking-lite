import { BookingSection } from "@/widgets/home/booking-section";
import { HeroSection } from "@/widgets/home/hero-section";
import { ServicesSection } from "@/widgets/home/services-section";
import { SiteFooter } from "@/widgets/home/site-footer";
import { SiteHeader } from "@/widgets/home/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <BookingSection />
        <ServicesSection />
      </main>
      <SiteFooter />
    </>
  );
}
