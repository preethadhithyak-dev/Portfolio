import Reveal from '../components/motion/Reveal';

const PIPELINE = [
  {
    step: '01',
    title: 'Editorial & Story',
    detail: 'Assembly, rhythm pacing, and sound-first narrative structure in Premiere Pro & Avid.',
  },
  {
    step: '02',
    title: 'Motion & 3D',
    detail: 'Title systems, HUD telemetry, and photoreal product renders in Cinema 4D, Octane, and After Effects.',
  },
  {
    step: '03',
    title: 'Color & Finishing',
    detail: 'ACEScct color management, custom 35mm film emulation, and DCP/broadcast mastering in DaVinci Resolve.',
  },
];

const RECOGNITION = [
  'Vimeo Staff Pick — 3x Honoree',
  'AICP Post Awards — Shortlist (Editorial)',
  'Motionographer — Featured Studio',
  'Cannes Lions — Bronze (Craft / Editing)',
];

export default function StudioPage() {
  return (
    <div className="min-h-screen bg-obsidian-950 pt-32 pb-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
            The Studio
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-alabaster-50 sm:text-5xl text-balance">
            Built for directors, agencies, and brands who obsess over{' '}
            <span className="font-serif italic font-normal text-amberfilm-400">
              craft
            </span>
            .
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-alabaster-400 sm:text-lg">
            KINOFORM operates as a nimble, senior-led creative post-production
            studio. Rather than passing your footage down a chain of junior
            operators, every frame is cut, animated, and graded directly by
            dedicated leads.
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PIPELINE.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08}>
              <div className="h-full rounded-sm border hairline-border bg-obsidian-900 p-8">
                <span className="font-mono text-xs text-amberfilm-400">
                  {item.step}
                </span>
                <h2 className="mt-4 font-display text-xl font-semibold text-alabaster-50">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-alabaster-400">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 rounded-sm border hairline-border bg-obsidian-900/50 p-8 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
                Recognition
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-alabaster-50">
                Selected Honors
              </h2>
            </div>
            <ul className="space-y-4 font-mono text-sm text-alabaster-200">
              {RECOGNITION.map((award) => (
                <li
                  key={award}
                  className="border-b hairline-border pb-3 last:border-b-0 last:pb-0"
                >
                  {award}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
