import { Contact } from '../sections/Contact';
import { DownloadBanner } from '../sections/DownloadBanner';
import { FAQ } from '../sections/FAQ';
import { Features } from '../sections/Features';
import { Footer } from '../sections/Footer';
import { Header } from '../sections/Header';
import { Hero } from '../sections/Hero';
import { HowItWorks } from '../sections/HowItWorks';
import { Pricing } from '../sections/Pricing';
import { Specialties } from '../sections/Specialties';

export function LandingPage() {
  return (
    <main id="top" className="page">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Specialties />
      <Pricing />
      <FAQ />
      <Contact />
      <DownloadBanner />
      <Footer />
    </main>
  );
}
