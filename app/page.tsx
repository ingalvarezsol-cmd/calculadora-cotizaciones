import { AuroraBackground } from "@/components/backdrop/AuroraBackground";
import { DotGrid } from "@/components/backdrop/DotGrid";
import { Calculator } from "@/components/calculator/Calculator";

export default function Home() {
  return (
    <main className="relative min-h-screen grain">
      <AuroraBackground />
      <DotGrid />
      <Calculator />
    </main>
  );
}
