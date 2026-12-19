import StudioEffects from "./components/StudioEffects";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CareerReel from "./components/CareerReel";
import Pathway from "./components/Pathway";
import Capabilities from "./components/Capabilities";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="top" className="app-shell">
      <StudioEffects />
      <Header />
      <main>
        <Hero />
        <CareerReel />
        <Pathway />
        <Capabilities />
      </main>
      <Footer />
    </div>
  );
}
