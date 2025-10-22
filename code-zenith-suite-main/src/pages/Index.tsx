import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Roles from "@/components/Roles";
import Skills from "@/components/Skills";
import Collaboration from "@/components/Collaboration";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Experience />
      <Roles />
      <Skills />
      <Collaboration />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
