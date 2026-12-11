import { ArrowDownRight, Mail, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Split-Screen Hero with matching height columns */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-blue-700">
              {PERSONAL_INFO.university}
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              {PERSONAL_INFO.programme}
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#0f213d] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08] text-balance">
              Hello, I&apos;m {PERSONAL_INFO.name}
            </h1>

            <p className="mt-4 font-display text-lg font-semibold text-slate-700 sm:text-xl">
              {PERSONAL_INFO.tagline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#project"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0f213d] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#163056] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0f213d] transition-colors duration-150 hover:border-blue-600 hover:bg-blue-50/50 hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Profile Image Container (Placeholder ready for personal photo replacement) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 lg:min-h-[430px]">
              {!imgError ? (
                <img
                  src={PERSONAL_INFO.profileImageUrl}
                  alt="Portrait placeholder for H Vinayakumar"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50/60 to-slate-100 p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0f213d]">
                    <User className="h-9 w-9" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-[#0f213d]">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Profile Portrait Placeholder
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a1628]/85 via-[#0a1628]/45 to-transparent px-5 pb-4 pt-12">
                <p className="text-xs font-medium text-blue-200">
                  Profile Photo Placeholder
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  B.Tech AI &amp; Machine Learning · REVA University
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Summary Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">University</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0f213d]">
              {PERSONAL_INFO.university}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Programme</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0f213d]">
              B.Tech AI &amp; ML
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Featured Team Project</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0f213d]">
              UniBuddy Smart Assistant
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Primary Contribution</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0f213d]">
              Auth, Voice &amp; Testing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
