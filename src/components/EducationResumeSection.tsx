import { Download, Eye, FileText, GraduationCap, Printer, X } from 'lucide-react';
import { useState } from 'react';
import { EDUCATION_DETAILS, PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function EducationResumeSection() {
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState(false);

  const handleDownloadClick = () => {
    if (PERSONAL_INFO.resume.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = PERSONAL_INFO.resume.resumePdfUrl;
      link.download = 'H_Vinayakumar_Resume.pdf';
      link.click();
      return;
    }

    // Fallback when PDF file is not yet attached: open clean printable resume preview & show clear notice
    setDownloadNotice(true);
    setShowResumeModal(true);
  };

  return (
    <section
      id="education"
      className="border-t border-slate-200 bg-slate-50/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Education Column */}
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="Academic Background"
              title="Education"
              description="Current undergraduate studies in Artificial Intelligence and Machine Learning alongside academic milestones."
            />

            <div className="mt-8 space-y-5">
              {EDUCATION_DETAILS.additionalMilestones.map((item, idx) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs font-medium text-blue-700">
                      {idx === 0 ? 'Current Degree' : 'Previous Education (Placeholder)'}
                    </p>
                    <p className="font-mono text-xs text-slate-500 tabular-nums">
                      {item.period}
                    </p>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-[#0f213d]">
                    {item.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-700">
                    <GraduationCap className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
                    <span>{item.institution}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.notes}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Resume Column */}
          <div id="resume" className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>

              <p className="mt-5 text-xs font-medium text-blue-700">Curriculum Vitae</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0f213d] sm:text-3xl">
                Resume
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Access a structured overview of my education at {PERSONAL_INFO.university}, technical skills, and contributions to the UniBuddy project.
              </p>

              <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Candidate</dt>
                  <dd className="font-medium text-[#0f213d]">{PERSONAL_INFO.name}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Programme</dt>
                  <dd className="font-medium text-[#0f213d]">B.Tech AI &amp; ML</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Status</dt>
                  <dd className="text-slate-600">{PERSONAL_INFO.resume.lastUpdatedPlaceholder}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleDownloadClick}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0f213d] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#163056] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDownloadNotice(false);
                    setShowResumeModal(true);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f213d] transition-colors duration-150 hover:border-blue-600 hover:text-blue-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Resume Summary</span>
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Placeholder ready: place your PDF in <span className="font-mono">public/</span> and set{' '}
                <span className="font-mono">resumePdfUrl</span> in{' '}
                <span className="font-mono">src/data/portfolioData.ts</span> to enable direct PDF download.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Printable Resume Preview Modal */}
      {showResumeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          onClick={() => setShowResumeModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1628]/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-blue-700">
                  Resume Summary Preview (PDF Placeholder)
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0f213d]">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-sm text-slate-600">
                  {PERSONAL_INFO.university} · {PERSONAL_INFO.programme}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                aria-label="Close resume preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#0f213d]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {downloadNotice && (
              <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-xs leading-relaxed text-blue-900">
                No static PDF file is linked yet. You can print or save this structured summary as a PDF right now, or attach your own PDF file via <span className="font-mono">resumePdfUrl</span>.
              </div>
            )}

            <div className="mt-6 space-y-5 text-sm text-slate-700">
              <div>
                <h4 className="font-display font-bold text-[#0f213d]">Profile</h4>
                <p className="mt-1 leading-relaxed">{PERSONAL_INFO.about.bio}</p>
              </div>

              <div>
                <h4 className="font-display font-bold text-[#0f213d]">Education</h4>
                <p className="mt-1">
                  <span className="font-medium">{EDUCATION_DETAILS.university}</span> —{' '}
                  {EDUCATION_DETAILS.programme} ({EDUCATION_DETAILS.academicYearPlaceholder})
                </p>
              </div>

              <div>
                <h4 className="font-display font-bold text-[#0f213d]">Technical Skills</h4>
                <p className="mt-1">
                  HTML · CSS · JavaScript · Python · Java · React · TypeScript · GitHub
                </p>
              </div>

              <div>
                <h4 className="font-display font-bold text-[#0f213d]">
                  Project Experience — UniBuddy
                </h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  <li>Authentication: Login/registration flow and Student, Parent, Applicant role selection.</li>
                  <li>Voice Assistant: Web Speech API speech-to-text, text-to-speech, and Stop Speaking control.</li>
                  <li>Integration Testing: End-to-end frontend/backend checks and issue reporting.</li>
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0f213d] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#163056]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print / Save as PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
