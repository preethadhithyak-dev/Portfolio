import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { fetchProjectBySlug } from '../services/projectService';
import Reveal from '../components/motion/Reveal';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchProjectBySlug(slug).then(({ data }) => {
      setProject(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian-950 pt-20">
        <p className="font-mono text-xs uppercase tracking-widest text-alabaster-400">
          Loading Reel...
        </p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian-950 px-6 pt-20 text-center">
        <h1 className="font-display text-3xl font-bold text-alabaster-50">
          Project Not Found
        </h1>
        <Link
          to="/work"
          className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amberfilm-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Archive
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-obsidian-950 pt-28 pb-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-alabaster-400 hover:text-amberfilm-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Archive
        </Link>

        <Reveal className="mt-8">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-amberfilm-400">
            {project.client} &mdash; {project.category}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-alabaster-50 sm:text-5xl">
            {project.title}
          </h1>
        </Reveal>

        {/* Cinema Player */}
        <div className="mt-10 overflow-hidden rounded-sm border hairline-border bg-black">
          <div className="relative aspect-video w-full">
            <video
              src={project.videoUrl}
              poster={project.thumbnailUrl}
              controls
              playsInline
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Metadata & Synopsis */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-alabaster-400">
              Synopsis
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-alabaster-200">
              {project.synopsis}
            </p>

            {project.deliverables && (
              <div className="mt-10">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-alabaster-400">
                  Deliverables
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border hairline-border bg-obsidian-900 px-4 py-1.5 font-mono text-xs text-alabaster-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 rounded-sm border hairline-border bg-obsidian-900/60 p-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-alabaster-600">
                Role
              </p>
              <p className="mt-1 text-sm text-alabaster-100">{project.role}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-alabaster-600">
                  Year
                </p>
                <p className="mt-1 font-mono text-sm text-alabaster-100">
                  {project.year}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-alabaster-600">
                  Runtime
                </p>
                <p className="mt-1 font-mono text-sm text-alabaster-100">
                  {project.duration}
                </p>
              </div>
            </div>
            {project.credits && (
              <div className="border-t hairline-border pt-5 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-alabaster-600">
                  Credits
                </p>
                {Object.entries(project.credits).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-xs">
                    <span className="font-mono uppercase text-alabaster-400">
                      {key}
                    </span>
                    <span className="text-alabaster-100">{value}</span>
                  </div>
                ))}
              </div>
            )}

            <Link
              to="/contact"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amberfilm-400 px-5 py-3 text-xs font-mono font-semibold uppercase tracking-widest text-obsidian-950 transition hover:bg-amberfilm-500"
            >
              Inquire About Similar Work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </div>
    </article>
  );
}
