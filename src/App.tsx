import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Header from './components/Header';
import Hero from './components/Hero';
import PageEffects from './components/PageEffects';
import Projects from './components/Projects';
import Skills from './components/Skills';

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <PageEffects />
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
