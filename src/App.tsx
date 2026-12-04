import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkContents from './components/WorkContents';
import Classes from './components/Classes';
import Tutorials from './components/Tutorials';
import AboutMe from './components/AboutMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="w-full min-h-screen bg-white font-sans text-gray-900 selection:bg-gray-900 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <WorkContents />
        <Classes />
        <Tutorials />
        <AboutMe />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
