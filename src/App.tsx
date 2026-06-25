import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";

function App() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased text-foreground">
      <Navbar />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}

export default App;
