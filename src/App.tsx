import Background from './components/Background';
import { FlyingAvatar } from './components/Avatar';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Games from './components/Games';
import Monitor from './components/Monitor';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useReveal from './components/useReveal';

function App() {
  useReveal();
  return (
    <>
      <Background />
      <FlyingAvatar />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Games />
        <Monitor />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
