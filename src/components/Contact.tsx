import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Check, Copy } from 'lucide-react';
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

  const field = (key: 'name' | 'email' | 'message') => ({
    id: `contact-${key}`,
    required: true,
    value: formData[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setFormData({ ...formData, [key]: e.target.value }),
  });

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Got numbers that don&apos;t match?</h2>
          <p className="lead">Hiring, or want to talk databases, payments or data pipelines? I&apos;d like to hear from you.</p>
          <p className="address">{PORTFOLIO_DATA.personal.email}</p>
          <div className="actions">
            <button type="button" className="btn" onClick={handleCopyEmail}>
              {copied ? <Check /> : <Copy />}<span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
            </button>
            <button type="button" className="btn btn-paper" onClick={onOpenResume}>Read my resume</button>
          </div>
          <div className="social">
            <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon />LinkedIn</a>
            <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noreferrer"><GithubIcon />GitHub</a>
          </div>
        </div>

        {status === 'sent' ? (
          <div role="status" className="sent"><Check /><h3>Message sent</h3><p>Thanks for writing. I&apos;ll reply by email.</p></div>
        ) : (
          <form onSubmit={handleSubmit}>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
            <label htmlFor="contact-name">Your name</label>
            <input type="text" autoComplete="name" {...field('name')} />
            <label htmlFor="contact-email">Your email</label>
            <input type="email" autoComplete="email" {...field('email')} />
            <label htmlFor="contact-message">Message</label>
            <textarea rows={5} {...field('message')} />
            <button type="submit" className="btn" disabled={status === 'sending'}>
              {!sendsDirectly ? 'Open in your email app' : status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            {status === 'failed' && (
              <p role="alert">That didn&apos;t send. Please try again, or email {PORTFOLIO_DATA.personal.email}.</p>
            )}
            <p className="note">
              {sendsDirectly
                ? 'Delivered to my inbox by Web3Forms. Your email is only used to reply.'
                : 'This opens a draft in your email app. No app? Copy my address instead.'}
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
