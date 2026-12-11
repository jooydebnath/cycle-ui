import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Mission from "@/components/Mission";
import HowItWorks from "@/components/HowItWorks";
import Faq from "@/components/Faq";
import Gallery from "@/components/Gallery";
import Audiences from "@/components/Audiences";
import Stats from "@/components/Stats";
import Revolutions from "@/components/Revolutions";
import Videos from "@/components/Videos";
import Team from "@/components/Team";
import Signup from "@/components/Signup";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollProgress />
      <CursorGlow />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Mission />
        <Revolutions />
        <Stats />
        <HowItWorks />
        <Gallery />
        <Audiences />
        <Videos />
        <Faq />
        <Team />
        <Signup />
      </main>
      <Footer />
    </>
  );
}
