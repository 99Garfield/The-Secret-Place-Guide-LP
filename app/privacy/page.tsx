import Link from 'next/link';
import Container from '@/components/Container';
import Section from '@/components/Section';
import Footer from '@/components/Footer';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | The Secret Place Guide',
  description: 'Privacy policy for The Secret Place Guide by Matheus Martins',
};

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>

            <div className="prose prose-lg max-w-none text-slate-300 space-y-6">
              <p className="text-sm text-slate-400">
                Last updated: January 1, 2026
              </p>

              <section>
                <h2 className="text-2xl font-semibold text-slate-100 mb-3">
                  Information We Collect
                </h2>
                <p>
                  When you sign up for our free Secret Place Starter Guide, we collect:
                </p>
                <ul>
                  <li>Your name</li>
                  <li>Your email address</li>
                </ul>
                <p>
                  This information is collected solely to send you the guide and occasional updates about devotional content.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-100 mb-3">
                  How We Use Your Information
                </h2>
                <p>
                  We use your information to:
                </p>
                <ul>
                  <li>Send you the Secret Place Starter Guide PDF</li>
                  <li>Send occasional devotional content and updates</li>
                  <li>Notify you about the 21-Day Secret Place Challenge</li>
                  <li>Share practical faith content and resources</li>
                </ul>
                <p>
                  We will never sell, rent, or share your email address with third parties for marketing purposes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-100 mb-3">
                  Email Communication
                </h2>
                <p>
                  By subscribing, you agree to receive emails from Matheus Martins and The Secret Place Guide. 
                  You can unsubscribe at any time by clicking the unsubscribe link at the bottom of any email.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-100 mb-3">
                  Third-Party Services
                </h2>
                <p>
                  We use Mailchimp to manage our email list and send communications. Your information is stored 
                  securely on Mailchimp&apos;s servers. Please review{' '}
                  <a
                    href="https://www.intuit.com/privacy/statement/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 underline"
                  >
                    Mailchimp&apos;s Privacy Policy
                  </a>{' '}
                  for more information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-100 mb-3">
                  Cookies and Analytics
                </h2>
                <p>
                  We may use cookies and analytics tools (like Google Analytics) to understand how visitors use our site. 
                  This helps us improve the experience. These tools collect anonymous usage data.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-100 mb-3">
                  Your Rights
                </h2>
                <p>
                  You have the right to:
                </p>
                <ul>
                  <li>Access the personal data we hold about you</li>
                  <li>Request correction of your personal data</li>
                  <li>Request deletion of your personal data</li>
                  <li>Unsubscribe from our emails at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-100 mb-3">
                  Contact Us
                </h2>
                <p>
                  If you have any questions about this privacy policy or how we handle your data, please{' '}
                  <Link href="/contact" className="text-amber-400 hover:text-amber-300 underline">
                    contact us
                  </Link>
                  .
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-100 mb-3">
                  Changes to This Policy
                </h2>
                <p>
                  We may update this privacy policy from time to time. Any changes will be posted on this page 
                  with an updated &quot;Last updated&quot; date.
                </p>
              </section>
            </div>
          </div>
        </Container>
      </Section>
      <Footer />
    </main>
  );
}

