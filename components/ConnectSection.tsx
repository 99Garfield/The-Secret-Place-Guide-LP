import Container from './Container';
import Section from './Section';
import MotionInView from './MotionInView';
import SocialIconButton from './SocialIconButton';
import { Music, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function ConnectSection() {
  return (
    <Section className="bg-slate-950/50">
      <Container size="md">
        <MotionInView className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-50 mb-4">
            Let&apos;s Stay Connected
          </h2>
          <p className="text-lg text-slate-300 text-balance">
            Follow along for daily devotionals, real talk about faith, 
            and practical ways to hear God&apos;s voice
          </p>
        </MotionInView>

        <MotionInView delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <SocialIconButton
              href="https://www.tiktok.com/@matheushnm"
              icon={<Music className="w-6 h-6" />}
              label="TikTok"
              followers="6.3K followers"
            />
            
            <SocialIconButton
              href="https://www.instagram.com/matheushnm/"
              icon={<Instagram className="w-6 h-6" />}
              label="Instagram"
              followers="3K followers"
            />
            
            <SocialIconButton
              href="https://x.com/matheushnm"
              icon={<Twitter className="w-6 h-6" />}
              label="X (Twitter)"
            />
            
            <SocialIconButton
              href="https://www.linkedin.com/in/matheushnm/"
              icon={<Linkedin className="w-6 h-6" />}
              label="LinkedIn"
            />
          </div>
        </MotionInView>
      </Container>
    </Section>
  );
}

