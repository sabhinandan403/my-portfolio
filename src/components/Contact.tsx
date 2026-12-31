import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ExternalLink, Send, Check, Copy, FileText } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';
import { Input } from '@/components/ui/neu/input';
import { Textarea } from '@/components/ui/neu/textarea';
import { LinkedinIcon, GithubIcon } from './Icons';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const sendsDirectly = Boolean(PORTFOLIO_DATA.personal.contactFormKey);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { contactFormKey, email } = PORTFOLIO_DATA.personal;
    const subject = `Portfolio message from ${formData.name}`;

    if (!contactFormKey) {
      const body = `${formData.message}\n\n${formData.name}\n${formData.email}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    // Hidden from people. Only bots tick it, and Web3Forms drops those messages.
    const botcheck = new FormData(e.currentTarget).get('botcheck') === 'on';
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: contactFormKey, subject, ...formData, botcheck }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || `HTTP ${response.status}`);
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      // The visitor's text stays in the form so nothing is lost.
      console.error('Contact form:', error);
      setStatus('failed');
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-accent-ink uppercase tracking-wider">
            Contact
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-snow tracking-tight">
            Get In Touch
          </h2>
          <p className="text-stone-600 dark:text-mist text-sm max-w-xl">
            Hiring, or want to talk databases, payments or data pipelines? I'd like to hear from you.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Links & Resume Card */}
          <div className="md:col-span-5 space-y-4">
            
            {/* 1-Click Email Copy Card */}
            <div className="editorial-card rounded-xl p-6 space-y-3">
              <div className="text-xs font-mono uppercase text-stone-500 dark:text-dim">Direct Email</div>
              <div className="text-sm font-semibold text-stone-900 dark:text-snow font-mono break-all">
                {PORTFOLIO_DATA.personal.email}
              </div>
              <Button onClick={handleCopyEmail} className="w-full font-mono text-xs">
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-ok" />
                    <span>Email Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-stone-500 dark:text-mist" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </Button>
            </div>

            {/* Resume Card (Clean & Professional) */}
            <div className="editorial-card rounded-xl p-6 space-y-3 border-accent/30">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-accent-ink font-semibold flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" /> Resume (PDF)
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-600/10 dark:bg-ok/10 text-emerald-800 dark:text-ok border border-emerald-600/20 dark:border-ok/20 font-semibold">
                  One page
                </span>
              </div>
              <p className="text-sm text-stone-600 dark:text-mist leading-relaxed">
                Open the PDF, or read it here on the page.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <Button asChild variant="accent" size="lg" className="flex-1 font-mono text-xs font-semibold">
                  <a href={PORTFOLIO_DATA.personal.resumeUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="size-3.5" />
                    View PDF Resume
                  </a>
                </Button>
                <Button onClick={onOpenResume} size="icon-lg" title="Quick View" aria-label="Quick view of resume">
                  <FileText className="size-4 text-accent-ink" />
                </Button>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-lg editorial-card flex items-center justify-center gap-2 text-xs font-mono text-stone-700 dark:text-mist hover:text-stone-900 dark:hover:text-snow"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-lg editorial-card flex items-center justify-center gap-2 text-xs font-mono text-stone-700 dark:text-mist hover:text-stone-900 dark:hover:text-snow"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>

          </div>

          {/* Right Column: Message Form */}
          <div className="md:col-span-7 editorial-card rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-stone-900 dark:text-snow">
                Send a message
              </h3>
            </div>

            {status === 'sent' ? (
              <div role="status" className="p-6 rounded-xl bg-emerald-600/10 dark:bg-ok/10 border border-emerald-600/30 dark:border-ok/30 text-center space-y-2">
                <Check className="w-8 h-8 text-emerald-700 dark:text-ok mx-auto" />
                <h4 className="text-sm font-semibold text-stone-900 dark:text-snow">Message sent</h4>
                <p className="text-sm text-stone-600 dark:text-mist">Thanks for writing. I&apos;ll reply by email.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-stone-600 dark:text-mist">Your Name</label>
                    <Input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Smith"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-stone-600 dark:text-mist">Your Email</label>
                    <Input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-stone-600 dark:text-mist">Message</label>
                  <Textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, data pipeline, or role requirements..."
                    />
                </div>

                <Button type="submit" variant="accent" size="lg" disabled={status === 'sending'} className="w-full font-mono text-xs font-semibold">
                  <Send className="size-3.5" />
                  {!sendsDirectly ? 'Open in your email app' : status === 'sending' ? 'Sending...' : 'Send message'}
                </Button>

                {status === 'failed' && (
                  <p role="alert" className="text-sm text-red-700 dark:text-red-400">
                    That didn&apos;t send. Please try again, or email {PORTFOLIO_DATA.personal.email}.
                  </p>
                )}
                <p className="text-sm text-stone-500 dark:text-mist">
                  {sendsDirectly
                    ? 'Delivered to my inbox by Web3Forms. Your email is only used to reply.'
                    : 'This opens a draft in your email app. No app? Copy my address instead.'}
                </p>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
