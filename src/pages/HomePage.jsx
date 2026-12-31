import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowUpRight, Film, Layers, Sparkles } from 'lucide-react';
import ProjectCard from '../components/ui/ProjectCard';
import ShowreelModal from '../components/ui/ShowreelModal';
import Reveal from '../components/motion/Reveal';
import { fetchProjects } from '../services/projectService';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    icon: Film,
    title: 'Editorial & Pacing',
    description:
      'Commercial, narrative, and documentary offline/online editing. Rhythm-first assembly built around sound and emotional arc.',
  },
  {
    icon: Layers,
    title: 'Motion & Title Design',
    description:
      'Main title sequences, 3D product visualization, and bespoke typographic systems engineered in Cinema 4D and After Effects.',
  },
  {
    icon: Sparkles,
    title: 'Color & Finishing',
    description:
      'ACEScct color pipelines, photochemical film emulation, and broadcast/theatrical mastering in DaVinci Resolve Studio.',
  },
];

const CLIENTS = ['Polestar', 'A24', 'Nike ACG', 'Sonos', 'Leica', 'Rivian'];

export default function HomePage() {
  const heroRef = useRef(null);
  const heroMediaRef = useRef(null);
  const [projects, setProjects] = useState([]);
  const [reelOpen, setReelOpen] = useState(false);

  useEffect(() => {
    fetchProjects().then(({ data }) => {
      setProjects(data.filter((p) => p.featured).slice(0, 4));
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroMediaRef.current) {
        gsap.to(heroMediaRef.current, {
          yPercent: 16,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-end overflow-hidden pt-28 pb-16 lg:pb-24"
      >
        <div ref={heroMediaRef} className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=2000&q=80"
            alt="Cinema production frame"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="cinema-vignette absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
              Creative Production &amp; Post Studio
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight text-alabaster-50 sm:text-6xl lg:text-7xl text-balance">
              We cut{' '}
              <span className="font-serif italic font-normal text-amberfilm-400">
                rhythm
              </span>{' '}
              into light and motion.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-alabaster-200/85 sm:text-lg">
              KINOFORM is an independent editorial, motion graphics, and visual
              storytelling studio crafting commercial films, title sequences, and
              brand anthems.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setReelOpen(true)}
                className="inline-flex items-center gap-3 rounded-full bg-amberfilm-400 px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-widest text-obsidian-950 transition hover:bg-amberfilm-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amberfilm-400 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch 2026 Reel
              </button>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full border border-alabaster-100/20 bg-obsidian-900/60 px-6 py-3.5 text-xs font-mono uppercase tracking-widest text-alabaster-100 backdrop-blur-sm transition hover:border-amberfilm-400 hover:text-amberfilm-400"
              >
                Explore Archive
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section className="border-t hairline-border bg-obsidian-950 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
                  Selected Works
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-alabaster-50 sm:text-4xl">
                  Recent Commissions
                </h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-alabaster-400 hover:text-amberfilm-400 transition-colors"
              >
                View All Projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {projects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-t hairline-border bg-obsidian-900/50 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
              Capabilities
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-alabaster-50 sm:text-4xl">
              End-to-end post-production under one roof.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={idx * 0.08}>
                  <div className="h-full rounded-sm border hairline-border bg-obsidian-900 p-8 transition hover:border-amberfilm-400/40">
                    <Icon className="h-6 w-6 text-amberfilm-400" />
                    <h3 className="mt-6 font-display text-xl font-semibold text-alabaster-50">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-alabaster-400">
                      {cap.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="border-t hairline-border bg-obsidian-950 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-alabaster-600">
            Trusted By Agencies &amp; Brands
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENTS.map((client) => (
              <div
                key={client}
                className="flex items-center justify-center rounded-sm border hairline-border bg-obsidian-900/40 py-5 font-display text-sm font-semibold tracking-widest uppercase text-alabaster-400"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t hairline-border bg-obsidian-950 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
              Now Booking Q1 / Q2
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-alabaster-50 sm:text-5xl text-balance">
              Have a script, rough cut, or campaign in mind?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-alabaster-400">
              Send over your treatment or timeline. We respond to all production
              inquiries within 24 hours.
            </p>
            <div className="mt-9">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-alabaster-50 px-7 py-3.5 text-xs font-mono font-semibold uppercase tracking-widest text-obsidian-950 transition hover:bg-amberfilm-400"
              >
                Start a Project Brief
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ShowreelModal isOpen={reelOpen} onClose={() => setReelOpen(false)} />
    </>
  );
}
