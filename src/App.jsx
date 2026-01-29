import { Contact } from "./section/Contact";
import { Skills } from "./section/Skills";
import { Hero } from "./section/Hero";
import { About } from "./section/About";
import { Project } from "./section/Project";
import { Navbar } from "./layout/Navbar";
import { Footer } from "./layout/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Project />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
