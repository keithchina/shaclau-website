'use client';

import { useEffect, useRef, useState } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  // The plot planner on the Services page passes the sketched plot in the link
  useEffect(() => {
    const form = formRef.current;
    const params = new URLSearchParams(window.location.search);
    const type = params.get('quote');
    const portions = Number(params.get('portions'));
    const transfer = Number(params.get('transfer'));
    const area = params.get('area') ?? '';
    const valid =
      (type === 'general' || type === 'cadastral') &&
      Number.isInteger(portions) &&
      portions >= 2 &&
      portions <= 50 &&
      Number.isInteger(transfer) &&
      transfer >= 0 &&
      transfer < portions &&
      /^[\d.]{1,8} acres$/.test(area);
    if (!form || !valid) return;
    (form.elements.namedItem('service') as HTMLSelectElement).value = 'Subdivision or title processing';
    const message = form.elements.namedItem('message') as HTMLTextAreaElement;
    if (!message.value) {
      message.value = `Please send me a ${type} quotation to subdivide about ${area} into ${portions} portions${
        transfer ? `, with ${transfer} transferred to new owners` : ''
      }.\nLR number: `;
    }
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <div>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
        <input
          type="hidden"
          name="access_key"
          value="0232e071-96c5-4e8a-b597-742e33694b7e"
        />
        <input type="hidden" name="subject" value="New enquiry from Shaclau website" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-ink">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Jane Wanjiru"
              className="mt-1.5 w-full rounded-md border border-line bg-white px-4 py-3 text-ink outline-none transition-colors placeholder:text-slate/50 focus:border-blue focus:ring-2 focus:ring-blue/20"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-ink">
              Phone <span className="font-normal text-slate">(optional)</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+254 7XX XXX XXX"
              className="mt-1.5 w-full rounded-md border border-line bg-white px-4 py-3 text-ink outline-none transition-colors placeholder:text-slate/50 focus:border-blue focus:ring-2 focus:ring-blue/20"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-md border border-line bg-white px-4 py-3 text-ink outline-none transition-colors placeholder:text-slate/50 focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="service" className="block text-sm font-semibold text-ink">
              Service needed
            </label>
            <select
              id="service"
              name="service"
              required
              defaultValue=""
              className="mt-1.5 w-full rounded-md border border-line bg-white px-4 py-3 text-ink outline-none transition-colors placeholder:text-slate/50 focus:border-blue focus:ring-2 focus:ring-blue/20"
            >
              <option value="" disabled>
                Choose a service
              </option>
              <option>Land or topographical survey</option>
              <option>Subdivision or title processing</option>
              <option>Setting out</option>
              <option>GIS mapping and analysis</option>
              <option>Structural design or audit</option>
              <option>Physical planning or change of use</option>
              <option>Not sure yet</option>
            </select>
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-semibold text-ink">
              Site location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              required
              placeholder="e.g. Kiminini, Trans-Nzoia"
              className="mt-1.5 w-full rounded-md border border-line bg-white px-4 py-3 text-ink outline-none transition-colors placeholder:text-slate/50 focus:border-blue focus:ring-2 focus:ring-blue/20"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-ink">
            Project details
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Plot size, LR number if you have it, and when you need the work done."
            className="mt-1.5 w-full rounded-md border border-line bg-white px-4 py-3 text-ink outline-none transition-colors placeholder:text-slate/50 focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-beacon px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-beacon-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              Sending…
            </>
          ) : (
            'Send message'
          )}
        </button>

        {status === 'success' && (
          <div role="status" className="flex items-start gap-2 rounded-md border-l-4 border-green-700 bg-green-50 p-4 text-sm text-green-800">
            <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Message sent. We&apos;ll reply within one business day.
          </div>
        )}
        {status === 'error' && (
          <div role="alert" className="flex items-start gap-2 rounded-md border-l-4 border-red-700 bg-red-50 p-4 text-sm text-red-800">
            <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Your message wasn&apos;t sent. Check your connection and try again, or email shaclaultd@gmail.com.
          </div>
        )}
      </form>
    </div>
  );
}