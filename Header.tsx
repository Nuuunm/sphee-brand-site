import { About } from "@/components/About";
import { ComingSoon } from "@/components/ComingSoon";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Mood } from "@/components/Mood";
import { Philosophy } from "@/components/Philosophy";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Mood />
      <Philosophy />
      <ComingSoon />
      <Footer />
    </main>
  );
}
