import { useState } from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/motion/Reveal';
import { submitInquiry } from '../services/inquiryService';

const SCOPES = [
  'Commercial Edit',
  'Motion Graphics & Titles',
  'Color & Finishing',
  'Full Post-Production',
];

const BUDGETS = ['$5k – $15k', '$15k – $35k', '$35k – $75k', '$75k+'];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    scope: SCOPES[0],
    budget: BUDGETS[1],
    timeline: '',
    brief: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      await submitInquiry(form);
      setStatus('success');
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong.');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950 pt-32 pb-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
            New Commissions
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-alabaster-50 sm:text-5xl">
            Start a Project Brief
          </h1>
          <p className="mt-4 max-w-xl text-base text-alabaster-400">
            Share your treatment, rough cut timeline, or production scope. We
            reply within 24 hours.
          </p>
        </Reveal>

        {status === 'success' ? (
          <div className="mt-12 rounded-sm border border-amberfilm-400/40 bg-obsidian-900 p-10 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-amberfilm-400" />
            <h2 className="mt-4 font-display text-2xl font-bold text-alabaster-50">
              Brief Received
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-alabaster-400">
              Thank you, {form.name}. Our producer will review your project
              details and follow up at {form.email} shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setForm({
                  name: '',
                  email: '',
                  company: '',
                  scope: SCOPES[0],
                  budget: BUDGETS[1],
                  timeline: '',
                  brief: '',
                });
                setStatus('idle');
              }}
              className="mt-6 rounded-full border hairline-border px-5 py-2 font-mono text-xs uppercase tracking-widest text-alabaster-200 hover:border-amberfilm-400 hover:text-amberfilm-400"
            >
              Submit Another Brief
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12 space-y-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-xs uppercase tracking-widest text-alabaster-400"
                >
                  Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="mt-2 w-full rounded-sm border hairline-border bg-obsidian-900 px-4 py-3 text-sm text-alabaster-50 placeholder:text-alabaster-600 focus:border-amberfilm-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-xs uppercase tracking-widest text-alabaster-400"
                >
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@agency.com"
                  className="mt-2 w-full rounded-sm border hairline-border bg-obsidian-900 px-4 py-3 text-sm text-alabaster-50 placeholder:text-alabaster-600 focus:border-amberfilm-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="company"
                  className="block font-mono text-xs uppercase tracking-widest text-alabaster-400"
                >
                  Studio / Brand
                </label>
                <input
                  id="company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="A24 / Independent"
                  className="mt-2 w-full rounded-sm border hairline-border bg-obsidian-900 px-4 py-3 text-sm text-alabaster-50 placeholder:text-alabaster-600 focus:border-amberfilm-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="timeline"
                  className="block font-mono text-xs uppercase tracking-widest text-alabaster-400"
                >
                  Target Delivery
                </label>
                <input
                  id="timeline"
                  type="text"
                  value={form.timeline}
                  onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                  placeholder="e.g. Late Q1 / 3 weeks"
                  className="mt-2 w-full rounded-sm border hairline-border bg-obsidian-900 px-4 py-3 text-sm text-alabaster-50 placeholder:text-alabaster-600 focus:border-amberfilm-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block font-mono text-xs uppercase tracking-widest text-alabaster-400">
                Discipline
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SCOPES.map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setForm({ ...form, scope })}
                    className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest transition ${
                      form.scope === scope
                        ? 'bg-amberfilm-400 text-obsidian-950 font-semibold'
                        : 'border hairline-border bg-obsidian-900 text-alabaster-400 hover:text-alabaster-100'
                    }`}
                  >
                    {scope}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-xs uppercase tracking-widest text-alabaster-400">
                Estimated Budget
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {BUDGETS.map((budget) => (
                  <button
                    key={budget}
                    type="button"
                    onClick={() => setForm({ ...form, budget })}
                    className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest transition ${
                      form.budget === budget
                        ? 'bg-alabaster-50 text-obsidian-950 font-semibold'
                        : 'border hairline-border bg-obsidian-900 text-alabaster-400 hover:text-alabaster-100'
                    }`}
                  >
                    {budget}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="brief"
                className="block font-mono text-xs uppercase tracking-widest text-alabaster-400"
              >
                Project Brief *
              </label>
              <textarea
                id="brief"
                rows={5}
                required
                value={form.brief}
                onChange={(e) => setForm({ ...form, brief: e.target.value })}
                placeholder="Tell us about the film, deliverables, and creative direction..."
                className="mt-2 w-full rounded-sm border hairline-border bg-obsidian-900 px-4 py-3 text-sm text-alabaster-50 placeholder:text-alabaster-600 focus:border-amberfilm-400 focus:outline-none"
              />
            </div>

            {status === 'error' && (
              <p className="font-mono text-xs text-tally-500">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center gap-2 rounded-full bg-amberfilm-400 px-7 py-3.5 text-xs font-mono font-semibold uppercase tracking-widest text-obsidian-950 transition hover:bg-amberfilm-500 disabled:opacity-60"
            >
              {status === 'submitting' ? 'Transmitting...' : 'Send Project Brief'}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
