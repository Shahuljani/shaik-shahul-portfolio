import Header from "./components/Header";
import Hero from "./components/Hero";
import Pathway from "./components/Pathway";
import Capabilities from "./components/Capabilities";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="top" className="app-shell">
      <Header />
      <main>
        <Hero />
        <Pathway />
        <Capabilities />
      </main>
      <Footer />
    </div>
  );
}
