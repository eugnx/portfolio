import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Lab from "@/components/Lab";
import Nav from "@/components/Nav";
import ScrollEffects from "@/components/ScrollEffects";
import Skills from "@/components/Skills";
import Work from "@/components/Work";
import { profile, siteUrl, socials } from "@/data/content";

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    jobTitle: profile.role,
    affiliation: { "@type": "CollegeOrUniversity", name: "Nottingham Trent University" },
    sameAs: socials.filter(s => s.label !== "Email").map(s => s.href),
    knowsAbout: ["Java", "Spring Boot", "REST APIs", "Next.js", "SQL"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <a href="#main" className="skip-link">Skip to main content</a>
      <ScrollEffects />
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Skills />
        <About />
        <Lab />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
