import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="flex-col items-center justify-center h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Reviews />
      <Contact />
      <Footer />

    </div>
  );
}