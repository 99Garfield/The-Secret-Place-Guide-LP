'use client';

import { FormEvent, useState } from 'react';
import Button from './Button';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function EmailCaptureForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong. Please try again.');
      }

      setSuccess(true);
      setName('');
      setEmail('');

      // Trigger PDF download
      const link = document.createElement('a');
      link.href = '/downloads/secret-place-starter-guide.pdf';
      link.download = 'secret-place-starter-guide.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Optional: Track download in Google Analytics
      // if (typeof window !== 'undefined' && (window as any).gtag) {
      //   (window as any).gtag('event', 'download', {
      //     event_category: 'Lead Magnet',
      //     event_label: 'Secret Place Starter Guide',
      //   });
      // }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
        <h3 className="text-xl font-semibold text-green-900 mb-2">Check your inbox!</h3>
        <p className="text-green-700 mb-4">
          Your guide is on its way. If you don&apos;t see it, check your spam folder.
          The PDF should also start downloading automatically.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="text-green-700 underline hover:text-green-800"
        >
          Submit another email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-1.5">
          Your Name
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-4 py-3 border border-slate-700 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-slate-900/50 text-slate-100 placeholder-slate-500"
          placeholder="First name works"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-1.5">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 border border-slate-700 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-slate-900/50 text-slate-100 placeholder-slate-500"
          placeholder="your@email.com"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <Button type="submit" fullWidth size="lg" disabled={loading}>
        {loading ? 'Sending...' : 'Send Me The Guide'}
      </Button>

      <p className="text-xs text-slate-400 text-center">
        I respect your inbox. Unsubscribe anytime. No spam, just real talk about faith.
      </p>
    </form>
  );
}

