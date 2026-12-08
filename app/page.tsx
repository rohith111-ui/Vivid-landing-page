import  Navbar  from "@/components/Navbar";
import  Hero  from "@/components/Hero";
import  LogoGrid  from "@/components/LogoGrid";
import  Stats  from "@/components/Stats";
import  Features from "@/components/Features";
import  Team  from "@/components/Team";
import  FAQ  from "@/components/Faq";
import  Footer  from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main className="site-shell">
        <section className="hero-section">
          <Navbar />
          <Hero />
        </section>
        <LogoGrid />
        <Stats />
        <Features />
        <Team />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}