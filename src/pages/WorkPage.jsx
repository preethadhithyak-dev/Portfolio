import { useEffect, useState } from 'react';
import ProjectCard from '../components/ui/ProjectCard';
import Reveal from '../components/motion/Reveal';
import { PROJECT_CATEGORIES } from '../data/projects';
import { fetchProjects } from '../services/projectService';

export default function WorkPage() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    fetchProjects().then(({ data }) => setProjects(data));
  }, []);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-obsidian-950 pt-32 pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
            Archive
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-alabaster-50 sm:text-5xl">
            Selected Work
          </h1>
          <p className="mt-4 max-w-xl text-base text-alabaster-400">
            Commercial edits, main title sequences, and visual essays crafted
            for global brands and independent filmmakers.
          </p>
        </Reveal>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2.5 border-b hairline-border pb-6"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest transition ${
                  active
                    ? 'bg-amberfilm-400 text-obsidian-950 font-semibold'
                    : 'border hairline-border bg-obsidian-900 text-alabaster-400 hover:border-alabaster-400 hover:text-alabaster-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
