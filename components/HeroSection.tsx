'use client';

import Image from 'next/image';
import Container from './Container';
import Section from './Section';
import Button from './Button';
import MotionInView from './MotionInView';

export default function HeroSection() {
  const scrollToOffer = () => {
    const offerSection = document.getElementById('offer');
    offerSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section className="pt-8 md:pt-16 pb-16 md:pb-24 bg-gradient-to-br from-slate-950 via-midnight-950 to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-midnight-900/30 via-transparent to-transparent"></div>
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column: Text content */}
          <MotionInView className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-50 mb-6 leading-tight text-balance">
              What if 15 minutes with Jesus could change{' '}
              <span className="text-amber-500">everything?</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed text-balance">
              Hey, I&apos;m Matheus. I help students discover what happens when you actually talk to God alone — 
              not in church, but in your room, where real conversations happen.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button size="lg" onClick={scrollToOffer}>
                Get the Free Starter Guide
              </Button>
            </div>

            {/* Profile section */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-amber-500 ring-offset-2 ring-offset-slate-950">
                <Image
                  src="/images/matheus-profile.jpg"
                  alt="Matheus Martins - Youth Pastor"
                  fill
                  className="object-cover scale-150"
                  style={{ objectPosition: 'center 30%' }}
                  quality={95}
                />
              </div>
              <div className="text-left">
                <div className="font-semibold text-slate-50">Matheus Martins</div>
                <div className="text-sm text-slate-400">Youth Pastor & Content Creator</div>
              </div>
            </div>
          </MotionInView>

          {/* Right column: Hero image */}
          <MotionInView delay={0.2} className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl shadow-midnight-900/50 border border-slate-800/50">
              <Image
                src="/images/hero-image.png"
                alt="Get to know God through His Word - Coffee, Bible, and devotional time"
                fill
                className="object-cover"
                priority
                quality={90}
              />
            </div>
          </MotionInView>
        </div>
      </Container>
    </Section>
  );
}

