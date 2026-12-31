import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t hairline-border bg-void-950 py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:items-end">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.22em] uppercase text-silver-50">
              Deviser Visuals
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-silver-400">
              International creative production studio. Editorial, motion
              graphics, and visual storytelling for cinema and culture.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-400">
            <Link to="/work" className="hover:text-titanium-300 transition-colors">
              Selected Work
            </Link>
            <Link to="/studio" className="hover:text-titanium-300 transition-colors">
              Studio
            </Link>
            <Link to="/contact" className="hover:text-titanium-300 transition-colors">
              Inquiries
            </Link>
          </div>

          <div className="md:text-right font-mono text-[11px] text-silver-600 space-y-1">
            <p>24.00 FPS — REC.709 / ACEScct</p>
            <p>&copy; {new Date().getFullYear()} DEVISER VISUALS. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
