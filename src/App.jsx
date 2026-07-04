import Cursor from "./components/Cursor";
import Starfield from "./components/Starfield";
import DitherBackground from "./components/DitherBackground";
import GrainOverlay from "./components/GrainOverlay";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Mission from "./components/Mission";
import Signal from "./components/Signal";
import Events from "./components/Events";
import Competitions from "./components/Competitions";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-grid-lines bg-[size:42px_42px] bg-opacity-30">
      <Starfield />
      <DitherBackground />
      <GrainOverlay />
      <Cursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Mission />
        <Signal />
        <Events />
        <Competitions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
