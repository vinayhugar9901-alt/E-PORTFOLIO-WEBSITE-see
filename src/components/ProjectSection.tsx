import { ArrowUpRight, Check, ExternalLink, Maximize2, Monitor, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { type ProjectScreenshot, UNIBUDDY_PROJECT } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ProjectSection() {
  const [selectedShot, setSelectedShot] = useState<ProjectScreenshot | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [repoNotice, setRepoNotice] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedShot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const handleRepoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (UNIBUDDY_PROJECT.githubRepoUrl.includes('your-username')) {
      event.preventDefault();
      setRepoNotice(true);
    }
  };

  return (
    <section id="project" className="border-t border-slate-200 bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker={`Featured Project · ${UNIBUDDY_PROJECT.domain}`}
            title={UNIBUDDY_PROJECT.title}
            description={UNIBUDDY_PROJECT.overview}
          />

          <div className="flex flex-col items-start gap-2 lg:items-end shrink-0">
            <a
              href={UNIBUDDY_PROJECT.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleRepoClick}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f213d] transition-colors duration-150 hover:border-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>GitHub Repository</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            {repoNotice && (
              <p className="text-xs text-slate-600">
                Placeholder link — update <span className="font-mono">githubRepoUrl</span> in{' '}
                <span className="font-mono">portfolioData.ts</span>.
              </p>
            )}
          </div>
        </div>

        {/* Problem Statement & Objectives */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-[#0f213d]">
              Problem Statement
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {UNIBUDDY_PROJECT.problemStatement}
            </p>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="font-display text-lg font-bold text-[#0f213d]">
                My Individual Contribution
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Worked on <span className="font-medium text-[#0f213d]">Authentication</span>,{' '}
                <span className="font-medium text-[#0f213d]">Voice Assistant</span> (Web Speech
                API), and <span className="font-medium text-[#0f213d]">Integration Testing</span>{' '}
                across frontend and backend flows.
              </p>
              <a
                href="#role"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800 whitespace-nowrap"
              >
                <span>Read detailed role breakdown</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[#0f213d]">
              Project Objectives
            </h3>
            <ul className="mt-4 space-y-3.5">
              {UNIBUDDY_PROJECT.objectives.map((objective) => (
                <li key={objective} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>

            {/* Technologies Used (Clean Architectural Grid, Zero Pill Spam) */}
            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="font-display text-lg font-bold text-[#0f213d]">
                Technologies Used
              </h3>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                {UNIBUDDY_PROJECT.technologies.map((tech, index) => (
                  <div key={tech} className="flex items-baseline gap-2 border-b border-slate-200/80 pb-2">
                    <dt className="font-mono text-xs text-slate-400 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </dt>
                    <dd className="text-sm font-medium text-[#0f213d]">{tech}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Main Features */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <h3 className="font-display text-xl font-bold text-[#0f213d]">
            Main Project Features
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {UNIBUDDY_PROJECT.features.map((feature, idx) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <span className="font-mono text-xs font-medium text-blue-700 tabular-nums pt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-medium text-slate-800">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Screenshots Gallery (with Lightbox Modal) */}
        <div className="mt-14 border-t border-slate-200 pt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0f213d]">
                Project Interface Previews
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Illustrative UI previews representing key UniBuddy workflows. Click any preview to inspect full size.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              Placeholder screens — swap with captured app screenshots anytime
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {UNIBUDDY_PROJECT.screenshots.map((shot) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => setSelectedShot(shot)}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors duration-150 hover:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                  {!failedImages[shot.id] ? (
                    <img
                      src={shot.imageUrl}
                      alt={shot.title}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(shot.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-4 text-center">
                      <Monitor className="h-8 w-8 text-[#0f213d]/60" />
                      <p className="mt-2 text-xs font-medium text-slate-600">{shot.title}</p>
                    </div>
                  )}
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/90 text-[#0f213d] shadow-sm transition-colors group-hover:bg-[#0f213d] group-hover:text-white">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-medium text-blue-700">{shot.tag}</p>
                  <h4 className="mt-1 font-display text-base font-bold text-[#0f213d]">
                    {shot.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {shot.caption}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedShot.title}
          onClick={() => setSelectedShot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1628]/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-xs font-medium text-blue-700">{selectedShot.tag}</p>
                <h4 className="font-display text-base font-bold text-[#0f213d] sm:text-lg">
                  {selectedShot.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedShot(null)}
                aria-label="Close preview modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0f213d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-slate-100">
              {!failedImages[selectedShot.id] ? (
                <img
                  src={selectedShot.imageUrl}
                  alt={selectedShot.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-full object-contain"
                />
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center p-8 text-center">
                  <Monitor className="h-12 w-12 text-slate-400" />
                  <p className="mt-3 text-sm font-medium text-slate-600">
                    {selectedShot.title}
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 bg-white px-5 py-3.5 text-sm text-slate-600">
              {selectedShot.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
