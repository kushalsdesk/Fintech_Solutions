import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Pricing } from "./components/Pricing";
import { TargetMarket } from "./components/TargetMarket";
import { Footer } from "./components/Footer";
import { FloatingChatWidget } from "./components/FloatingChatWidget";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <TargetMarket />
      </main>
      <Footer />
      <FloatingChatWidget />
    </div>
  );
}
