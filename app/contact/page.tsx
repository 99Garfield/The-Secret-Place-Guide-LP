import Link from 'next/link';
import Container from '@/components/Container';
import Section from '@/components/Section';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { ArrowLeft, Mail, Instagram, Music } from 'lucide-react';

export const metadata = {
  title: 'Contact | The Secret Place Guide',
  description: 'Get in touch with Matheus Martins',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-950">
      <Section className="flex-1">
        <Container size="md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="bg-slate-900/60 backdrop-blur-sm rounded-xl p-8 md:p-12 shadow-2xl border border-slate-800/50">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-50 mb-6">
              Get In Touch
            </h1>

            <div className="space-y-8">
              <div>
                <p className="text-lg text-slate-300 mb-6">
                  Have questions about the Secret Place Guide? Want to share your devotional journey? 
                  Or just want to say hi? I&apos;d love to hear from you!
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-100 mb-4">
                    Best Ways to Reach Me:
                  </h2>

                  <div className="space-y-4">
                    <a
                      href="mailto:hello@thesecretplaceguide.com"
                      className="flex items-center gap-4 p-4 rounded-lg border border-slate-700 hover:border-amber-500/50 hover:bg-slate-800/50 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center group-hover:bg-amber-500/30 transition-colors">
                        <Mail className="w-6 h-6 text-amber-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-200">Email</div>
                        <div className="text-sm text-slate-400">hello@thesecretplaceguide.com</div>
                      </div>
                    </a>

                    <a
                      href="https://www.instagram.com/matheushnm/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg border border-slate-700 hover:border-amber-500/50 hover:bg-slate-800/50 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center group-hover:bg-amber-500/30 transition-colors">
                        <Instagram className="w-6 h-6 text-amber-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-200">Instagram</div>
                        <div className="text-sm text-slate-400">@matheushnm (DMs open)</div>
                      </div>
                    </a>

                    <a
                      href="https://www.tiktok.com/@matheushnm"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg border border-slate-700 hover:border-amber-500/50 hover:bg-slate-800/50 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center group-hover:bg-amber-500/30 transition-colors">
                        <Music className="w-6 h-6 text-amber-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-200">TikTok</div>
                        <div className="text-sm text-slate-400">@matheushnm (Comment or DM)</div>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800">
                  <h3 className="text-lg font-semibold text-slate-100 mb-3">
                    Response Time
                  </h3>
                  <p className="text-slate-300">
                    I try to respond to all messages within 24-48 hours. If you don&apos;t hear back, 
                    your message might have gotten lost — feel free to reach out again!
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-800">
                  <h3 className="text-lg font-semibold text-slate-100 mb-3">
                    Looking for the Free Guide?
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Head back to the home page to grab your free Secret Place Starter Guide.
                  </p>
                  <Link href="/">
                    <Button>Get the Free Guide</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <Footer />
    </main>
  );
}

