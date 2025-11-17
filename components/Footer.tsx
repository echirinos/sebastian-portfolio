'use client';

import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400">
            © {currentYear} Sebastian Chirinos. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="mailto:Sebaschii30@gmail.com"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Email Sebastian Chirinos"
            >
              <Mail className="w-5 h-5" />
              <span className="text-sm">Email</span>
            </a>

            <a
              href="tel:+17865208628"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Phone Sebastian Chirinos"
            >
              <Phone className="w-5 h-5" />
              <span className="text-sm">786-520-8628</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
