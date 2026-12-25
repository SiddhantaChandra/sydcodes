import Hero from "./sections/Hero";
import Navbar from "./components/Navbar/Navbar";
import Experience from "./sections/experience/PanelsVariant";
import Projects from "./sections/projects/WalkthroughVariant";
import TechnicalExpertise from "./sections/TechnicalExpertise";
import ContactMe from "./sections/ContactMe";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <TechnicalExpertise />
        <ContactMe />
      </main>
      <Footer />
    </div>
  );
}
