import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import './index.css'

export default function App() {
  return (
    <>
      <Navbar />

      <div className="page-content">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>

      {/* Footer OUTSIDE page-content */}
      <Footer />
    </>
  );
}
