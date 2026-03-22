import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Pricing } from "./components/Pricing";
import { TargetMarket } from "./components/TargetMarket";
import { Footer } from "./components/Footer";
import { FloatingChatWidget } from "./components/FloatingChatWidget";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      <Navbar />
      <main>
        <div className="relative w-full">
          <GridPattern
            width={30}
            height={30}
            squares={[
              [4, 4], [5, 1], [8, 2], [5, 3], [5, 5], [10, 10], [12, 15],
              [15, 10], [10, 15], [15, 10], [10, 15], [15, 10],
              [20, 5], [25, 12], [30, 8], [35, 15], [40, 10], [45, 20],
              [2, 18], [8, 22], [18, 25], [22, 30], [28, 28], [32, 35],
              [50, 5], [55, 15], [60, 10], [65, 25], [70, 20],
              [12, 28], [15, 30], [20, 35], [25, 40], [30, 45], [35, 50],
              [40, 30], [45, 35], [50, 40], [55, 45], [60, 50], [65, 55],
              [70, 40], [75, 45], [80, 50], [85, 55], [90, 60], [95, 65],
              [100, 70], [105, 75], [110, 80], [115, 85], [120, 90],
              [-5, 5], [-10, 10], [-15, 15], [-20, 20], [-25, 25], [-30, 30],
              [5, 20], [10, 25], [15, 20], [20, 25], [25, 20], [30, 25],
              [35, 20], [40, 25], [45, 20], [50, 25], [55, 20], [60, 25],
              [65, 20], [70, 25], [75, 20], [80, 25], [85, 20], [90, 25],
              [10, -5], [20, -10], [30, -5], [40, -10], [50, -5], [60, -10]
            ]}
            className={cn(
              "mask-[radial-gradient(1000px_circle_at_center,white,transparent)]",
              "fixed inset-0 h-screen w-screen skew-y-12 scale-150 opacity-40 z-0",
              "fill-teal-500/20 stroke-slate-200"
            )}
          />
          <div className="relative z-10">
            <Hero />
            <Services />
            <Pricing />
          </div>
        </div>
        <TargetMarket />
      </main>
      <Footer />
      <FloatingChatWidget />
    </div>
  );
}
