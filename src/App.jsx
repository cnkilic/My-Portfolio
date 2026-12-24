import AnchorLinks from "./components/AnchorLinks/AnchorLinks";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Experiences from "./components/Experiences/Experiences";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import SectionDivider from "./components/SectionDivider/SectionDivider";

function App() {
  return (
    <div className="font-sans bg-dark-900 text-zinc-200 overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <Home />
      <SectionDivider fromColor="#0a0a0f" toColor="#111118" />
      <About />
      <SectionDivider fromColor="#111118" toColor="#0a0a0f" />
      <Projects />
      <SectionDivider fromColor="#0a0a0f" toColor="#111118" />
      <Experiences />
      <SectionDivider fromColor="#111118" toColor="#0a0a0f" />
      <Contact />
      <AnchorLinks />
      <Footer />
    </div>
  );
}

export default App;
