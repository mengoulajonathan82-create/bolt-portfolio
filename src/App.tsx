import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Blog from './components/Blog';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ArticleDetail from './components/ArticleDetail';
import PageEffects from './components/PageEffects';

function App() {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  if (selectedArticleId) {
    return (
      <div className="min-h-screen bg-gray-900">
        <PageEffects />
        <Header />
        <ArticleDetail
          articleId={selectedArticleId}
          onBack={() => setSelectedArticleId(null)}
        />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <PageEffects />
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Blog onArticleSelect={setSelectedArticleId} />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
