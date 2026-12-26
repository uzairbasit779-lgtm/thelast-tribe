import { Header, Hero, InfoBar } from '@/components/Header';
import { SignatureDishes } from '@/components/SignatureDishes';
import { Gallery, Reviews } from '@/components/GalleryReviews';
import { Reservation } from '@/components/Reservation';
import { Visit, Footer } from '@/components/Visit';

function App() {
  return (
    <div className="min-h-screen bg-stone-950 antialiased">
      <Header />
      <main>
        <Hero />
        <InfoBar />
        <SignatureDishes />
        <Gallery />
        <Reviews />
        <Reservation />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}

export default App;
