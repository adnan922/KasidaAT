import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsMarquee from "@/components/StatsMarquee";
import Craft from "@/components/Craft";
import Collections from "@/components/Collections";
import InstagramFeed from "@/components/InstagramFeed";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsMarquee />
      <Craft />
      <Collections />
      <InstagramFeed />
      <Contact />
      <Footer />
    </main>
  );
}
