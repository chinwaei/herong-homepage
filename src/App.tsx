import { Nav } from '@/components/Nav';
import { Footer, AudioToggle } from '@/components/Footer';
import { Hero } from '@/sections/Hero';
import { Horizon } from '@/sections/Horizon';
import { Explorer } from '@/sections/Explorer';
import { Root } from '@/sections/Root';
import { Odyssey } from '@/sections/Odyssey';

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />
      <main>
        <Hero />
        <Horizon />
        <Explorer />
        <Root />
        <Odyssey />
      </main>
      <Footer />
      <AudioToggle />
    </div>
  );
}
