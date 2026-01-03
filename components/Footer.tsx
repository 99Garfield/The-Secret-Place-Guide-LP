import Link from 'next/link';
import Container from './Container';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/50 text-slate-400 py-12">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm mb-2">
              © 2026 Matheus Martins. All rights reserved.
            </p>
            <p className="text-sm flex items-center justify-center md:justify-start gap-2">
              Built with <Heart className="w-4 h-4 text-amber-500 fill-amber-500" /> for students seeking Jesus
            </p>
          </div>

          <div className="flex gap-6 text-sm">
            <Link 
              href="/privacy" 
              className="hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link 
              href="/contact" 
              className="hover:text-amber-400 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

