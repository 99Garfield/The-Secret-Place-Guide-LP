import Container from './Container';
import Section from './Section';
import Badge from './Badge';
import MotionInView from './MotionInView';
import { Calendar, Users, Sparkles } from 'lucide-react';

export default function ChallengeTeaser() {
  return (
    <Section className="bg-gradient-to-br from-slate-950 via-midnight-950 to-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/10 via-transparent to-transparent"></div>
      <Container size="md" className="relative z-10">
        <MotionInView>
          <div className="bg-slate-900/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border-2 border-amber-500/30 relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl opacity-50 -z-0" />
            
            <div className="relative z-10">
              <div className="flex justify-center mb-6">
                <Badge className="text-base px-4 py-2 bg-amber-500/30 text-amber-300 border-amber-500/40">
                  <Sparkles className="w-4 h-4 mr-2 inline" />
                  Coming January 2026
                </Badge>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-50 mb-4 text-center">
                Join the 21-Day Secret Place Challenge
              </h2>

              <p className="text-lg text-slate-300 mb-8 text-center text-balance">
                Starting this January, I&apos;m taking my youth group through a 21-day devotional journey. 
                Want to join us? Sign up above and you&apos;ll get all the details.
              </p>

              {/* Visual calendar graphic */}
              <div className="flex justify-center gap-8 mb-8">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mb-2">
                    <Calendar className="w-8 h-8 text-amber-400" />
                  </div>
                  <div className="text-sm font-medium text-slate-200">21 Days</div>
                  <div className="text-xs text-slate-400">Daily devotionals</div>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mb-2">
                    <Users className="w-8 h-8 text-amber-400" />
                  </div>
                  <div className="text-sm font-medium text-slate-200">Community</div>
                  <div className="text-xs text-slate-400">Journey together</div>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mb-2">
                    <Sparkles className="w-8 h-8 text-amber-400" />
                  </div>
                  <div className="text-sm font-medium text-slate-200">Transform</div>
                  <div className="text-xs text-slate-400">Build the habit</div>
                </div>
              </div>

              <p className="text-center text-slate-400 italic">
                Build a habit that changes everything — one day at a time.
              </p>
            </div>
          </div>
        </MotionInView>
      </Container>
    </Section>
  );
}

