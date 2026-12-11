import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const pillars = [
    {
      number: '01',
      title: 'Educational Background',
      content: PERSONAL_INFO.about.educationSummary,
    },
    {
      number: '02',
      title: 'Core Interests',
      content: PERSONAL_INFO.about.interests,
    },
    {
      number: '03',
      title: 'Technical Knowledge',
      content: PERSONAL_INFO.about.technicalKnowledge,
    },
    {
      number: '04',
      title: 'Career Objective',
      content: PERSONAL_INFO.about.careerObjective,
    },
  ];

  return (
    <section id="about" className="bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="About Me"
              title="Focused on practical software and intelligent web tools"
            />
            <p className="mt-5 text-base leading-relaxed text-slate-700">
              {PERSONAL_INFO.about.bio}
            </p>
            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-sm font-medium text-[#0f213d]">Current Focus</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Applying React, TypeScript, Python, and structured testing practices to build dependable user-facing campus software.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7"
          >
            {pillars.map((item) => (
              <article
                key={item.number}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                  {item.number}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0f213d]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.content}
                </p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
