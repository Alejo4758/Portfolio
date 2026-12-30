import SpaceBackground from "./components/SpaceBackground/SpaceBackground";
import HeroSection from "./components/HeroSection/HeroSection";

export default function App () {
  return (
    <div className="relative min-h-screen text-starlight">
      <SpaceBackground/>

      <main className="relative z-10">
        <HeroSection/>
      </main>
    </div>
  )
}