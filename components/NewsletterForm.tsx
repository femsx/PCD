"use client";

import { useState } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface NewsletterFormProps {
  source: string;
  variant?: 'banner' | 'footer';
}

export default function NewsletterForm({ source, variant = 'banner' }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const isBanner = variant === 'banner';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;

    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || 'Something went wrong. Please try again.');
      }

      setStatus('success');
      setMessage("You're subscribed! Thank you for joining us.");
      setEmail('');
    } catch (err: any) {
      setStatus('error');
      setMessage(err?.message || 'Something went wrong. Please try again.');
    }
  };

  const formClass = isBanner
    ? 'flex flex-col sm:flex-row gap-3 max-w-md mx-auto'
    : 'flex flex-col gap-2';

  const inputClass = isBanner
    ? 'px-5 py-3.5 text-white w-full focus:outline-none focus:border-pcd-yellow bg-pcd-purple-dark border border-pcd-purple-light rounded-none text-sm'
    : 'px-4 py-2.5 text-white w-full focus:outline-none focus:border-pcd-yellow text-sm bg-pcd-purple border border-pcd-purple-light rounded-none';

  const buttonClass = isBanner
    ? 'w-full sm:w-auto px-6 py-3.5 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs rounded-none hover:bg-pcd-yellow-hover active:scale-[0.98] transition-all shadow-md shrink-0 whitespace-nowrap border border-pcd-yellow/20 disabled:opacity-60 disabled:cursor-not-allowed'
    : 'bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs px-4 py-3 hover:bg-pcd-yellow-hover hover:scale-[1.01] transition-all shadow-md rounded-none disabled:opacity-60 disabled:cursor-not-allowed';

  return (
    <div>
      <form onSubmit={handleSubmit} className={formClass}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={isBanner ? 'Enter your professional email' : 'Enter your email'}
          aria-label="Email address"
          required
          className={inputClass}
        />
        <button type="submit" disabled={status === 'loading'} className={buttonClass}>
          {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
        </button>
      </form>
      {message && (
        <p
          role="status"
          className={`mt-3 text-xs ${isBanner ? 'text-center' : ''} ${
            status === 'success' ? 'text-pcd-yellow' : 'text-red-300'
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
