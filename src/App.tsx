import { ScrollMorphStage } from "./components/ScrollMorphStage";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

export function App() {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      <main className="relative z-10">
        <ScrollMorphStage />
      </main>
    </div>
  );
}

export default App;
