import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Qualifications from "./components/Qualifications";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navigation />
      <Hero />
      <Qualifications />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
