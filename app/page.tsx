import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedVehicles from "@/components/FeaturedVehicles";
import ServiceSection from "@/components/ServiceSection";
import PartsSection from "@/components/PartsSection";
import TrackRecord from "@/components/TrackRecord";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

// Vehicle data can change via the admin panel, so always render fresh.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedVehicles />
        <ServiceSection />
        <PartsSection />
        <TrackRecord />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
