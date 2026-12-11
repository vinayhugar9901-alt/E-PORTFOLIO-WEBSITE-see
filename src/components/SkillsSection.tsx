import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILLS_DATA, type SkillItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

type SkillFilter = 'All' | SkillItem['category'];

const FILTER_OPTIONS: SkillFilter[] = [
  'All',
  'Web & Frontend',
  'Languages',
  'Tools & Collaboration',
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');

  const filteredSkills =
    activeFilter === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            kicker="Technical Skills"
            title="Core languages, web technologies, and workflow tools"
            description="Technologies applied across university coursework and collaborative team development on UniBuddy."
          />

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isSelected
                      ? 'bg-white text-[#0f213d] shadow-sm'
                      : 'text-slate-600 hover:text-[#0f213d]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredSkills.map((skill) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-300"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {skill.category}
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">
                    ·
                  </span>
                  <span className="text-blue-700">{skill.focusLabel}</span>
                </p>

                <h3 className="mt-2 font-display text-xl font-bold text-[#0f213d]">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {skill.context}
                </p>
              </div>

              {/* Clean Progress Indicator */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Familiarity</span>
                  <span className="font-mono tabular-nums text-[#0f213d]">
                    {skill.levelValue}%
                  </span>
                </div>
                <div
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-valuenow={skill.levelValue}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} familiarity indicator`}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0f213d] to-blue-600 transition-all duration-300"
                    style={{ width: `${skill.levelValue}%` }}
                  />
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
