import Navbar from "./components/Navbar";
import Hero from "./section/Hero";
import About from "./section/About";
import Skills from "./section/Skills";
import Projects from "./section/Projects";
import Experience from "./section/Experience";
import Achievements from "./section/Achievements";
import Resume from "./section/Resume";
import Contact from "./section/Contact";
import Footer from "./components/Footer";
import PortfolioBot from "./components/PortfolioBot";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Resume />
      <Contact />
      <Footer />
      <PortfolioBot />
    </div>
  );
}
export default App;
