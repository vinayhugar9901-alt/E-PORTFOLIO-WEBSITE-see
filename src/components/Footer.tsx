import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#0f213d] text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-white">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 text-xs text-slate-300">
            {PERSONAL_INFO.university}
            <span aria-hidden="true" className="mx-2 text-slate-500">
              ·
            </span>
            {PERSONAL_INFO.programme}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300"
        >
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#project" className="hover:text-white transition-colors">
            UniBuddy
          </a>
          <a href="#role" className="hover:text-white transition-colors">
            My Role
          </a>
          <a href="#education" className="hover:text-white transition-colors">
            Education
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.contact.email}`}
            aria-label="Email placeholder"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:border-blue-400 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub placeholder"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:border-blue-400 hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn placeholder"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:border-blue-400 hover:text-white"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>&copy; {currentYear} {PERSONAL_INFO.name}. Personal E-Portfolio.</p>
          <p>Update placeholder links and academic dates before publishing.</p>
        </div>
      </div>
    </footer>
  );
}
