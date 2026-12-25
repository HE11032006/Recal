import { Comparison } from "./components/Comparison";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProductShowcase } from "./components/ProductShowcase";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <ProductShowcase />
        <Comparison />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
