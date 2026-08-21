import React, { useState } from 'react';
import { 
  Globe, 
  ArrowRight, 
  Code2, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink,
  Users,
  Cpu
} from 'lucide-react';

export default function App() {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setEmailSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased flex flex-col justify-between selection:bg-stone-200">
      {/* Navigation */}
      <header className="border-b border-stone-200 bg-stone-50/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-stone-900 text-stone-50 flex items-center justify-center font-semibold text-sm shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-semibold text-stone-900 tracking-tight">Project Launchpad</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-800 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live on Cloud Run
            </div>
          </div>
        </div>
      </header>

      {/* Main Hero Content */}
      <main className="max-w-5xl mx-auto px-6 py-16 sm:py-24 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-200/70 text-stone-700 text-xs font-medium mb-8">
            <Globe className="w-3.5 h-3.5" />
            <span>Ready for Squarespace Domain Mapping</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 leading-[1.12]">
            A new digital experience is in development.
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-stone-600 leading-relaxed font-normal">
            This site is hosted and running. The foundational architecture is deployed, and our team is actively building out features and content.
          </p>

          {/* Quick Info Cards */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl border border-stone-200 bg-white shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-700 mb-3">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-semibold text-stone-900">Google Cloud Backend</h3>
              <p className="mt-1 text-xs text-stone-500 leading-normal">
                Scalable Cloud Run container environment with full API capability.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-stone-200 bg-white shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-700 mb-3">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-semibold text-stone-900">Collaborative Workspace</h3>
              <p className="mt-1 text-xs text-stone-500 leading-normal">
                Configured for mentorship, collaborative coding, and continuous iteration.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-stone-200 bg-white shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-700 mb-3">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-semibold text-stone-900">Modern Frontend Stack</h3>
              <p className="mt-1 text-xs text-stone-500 leading-normal">
                React, TypeScript, and Tailwind CSS built for speed and clean design.
              </p>
            </div>
          </div>

          {/* Contact / Update Form */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-white border border-stone-200/90 shadow-xs">
            <h2 className="text-base font-semibold text-stone-900">Stay Updated</h2>
            <p className="mt-1 text-sm text-stone-500">
              Leave an email address to receive notifications when new updates are published.
            </p>

            {emailSubmitted ? (
              <div className="mt-4 flex items-center gap-2.5 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Thank you! We have logged your interest and will keep you posted.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex flex-col sm:flex-row gap-3">
                <input
                  id="email-input"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-stone-300 bg-stone-50 text-stone-900 placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-stone-900 transition-all"
                />
                <button
                  id="submit-email-btn"
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-stone-900 text-stone-50 text-sm font-medium hover:bg-stone-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <span>Notify Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} Project Launchpad. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-stone-400" />
              Built with React &amp; Tailwind
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
