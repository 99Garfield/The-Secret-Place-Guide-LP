import Container from './Container';
import Section from './Section';
import MotionInView from './MotionInView';

export default function StorySection() {
  return (
    <Section className="relative bg-slate-900/30">
      {/* Moody background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-midnight-950/30 to-slate-950 opacity-50" />
      
      <Container size="md" className="relative z-10">
        <MotionInView>
          <div className="bg-slate-900/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border border-slate-800/50 shadow-midnight-900/30">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-50 mb-6 text-center">
              My Story
            </h2>
            
            <div className="prose prose-lg max-w-none text-slate-300 leading-relaxed space-y-4">
              <p>
                I grew up in church, saw God touching people and thought I was touched too. 
                I fell away from His presence until one day He met me in my room.
              </p>
              
              <p>
                After that, everything changed — depressive thoughts stopped, anxiety went away, 
                my life felt like it had a purpose. And I had one: to live in relationship with God.
              </p>
              
              <p>
                All I had to do was talk to Him. Not in front of other people, but alone, 
                where deep conversations happen. You don&apos;t talk about deep things in front of everyone. 
                A good friend won&apos;t call you out in front of everybody either.
              </p>
              
              <p className="font-semibold text-amber-400 text-xl">
                And that&apos;s God — a good friend to me and to you.
              </p>
            </div>
          </div>
        </MotionInView>
      </Container>
    </Section>
  );
}

