import Container from './Container';
import Section from './Section';
import MotionInView from './MotionInView';
import EmailCaptureForm from './EmailCaptureForm';
import { BookOpen, Clock, MapPin, HelpCircle } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Why devotionals matter',
    description: 'And why alone time with God changes everything',
  },
  {
    icon: Clock,
    title: 'How to structure your time',
    description: 'Simple, practical steps that actually work',
  },
  {
    icon: MapPin,
    title: 'Where to start in the Bible',
    description: '1 Proverbs a day + a New Testament book',
  },
  {
    icon: HelpCircle,
    title: 'Most asked questions answered',
    description: 'Like which Bible version to use',
  },
];

export default function OfferSection() {
  return (
    <Section id="offer" className="bg-gradient-to-br from-midnight-950 via-slate-950 to-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-midnight-900/20 via-transparent to-transparent"></div>
      <Container size="md" className="relative z-10">
        <MotionInView className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-50 mb-4">
            Start Your Secret Place Journey
          </h2>
          <p className="text-lg md:text-xl text-slate-300 text-balance">
            Get the free 2-page guide that shows you exactly how to start 
            (even if you&apos;ve never done this before)
          </p>
        </MotionInView>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* What's inside */}
          <MotionInView delay={0.1}>
            <div className="bg-slate-900/60 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-2xl border border-slate-800/50">
              <h3 className="text-2xl font-semibold text-slate-50 mb-6">
                What&apos;s Inside:
              </h3>
              
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
                        <feature.icon className="w-5 h-5 text-amber-400" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-200 mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </MotionInView>

          {/* Email form */}
          <MotionInView delay={0.2}>
            <div className="bg-slate-900/60 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-2xl border border-slate-800/50 sticky top-8">
              <EmailCaptureForm />
            </div>
          </MotionInView>
        </div>
      </Container>
    </Section>
  );
}

