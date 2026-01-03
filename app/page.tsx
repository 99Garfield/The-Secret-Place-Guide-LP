import HeroSection from '@/components/HeroSection';
import StorySection from '@/components/StorySection';
import OfferSection from '@/components/OfferSection';
import ChallengeTeaser from '@/components/ChallengeTeaser';
import ConnectSection from '@/components/ConnectSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StorySection />
      <OfferSection />
      <ChallengeTeaser />
      <ConnectSection />
      <Footer />
    </main>
  );
}

