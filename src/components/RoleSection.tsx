import { CheckCircle2, FlaskConical, Mic, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { MY_CONTRIBUTIONS, type RoleContribution } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ROLE_ICONS: Record<RoleContribution['id'], React.ReactNode> = {
  authentication: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
  'voice-assistant': <Mic className="h-5 w-5" aria-hidden="true" />,
  'integration-testing': <FlaskConical className="h-5 w-5" aria-hidden="true" />,
};

export function RoleSection() {
  const [activeRoleId, setActiveRoleId] = useState<RoleContribution['id']>('authentication');
  const activeRole =
    MY_CONTRIBUTIONS.find((role) => role.id === activeRoleId) ?? MY_CONTRIBUTIONS[0];

  return (
    <section id="role" className="border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Individual Responsibilities"
          title="My Contribution to UniBuddy"
          description="Focused ownership across three practical pillars: user authentication with role selection, browser-based voice interaction, and end-to-end integration testing."
        />

        {/* Three-Column Overview Cards (Interactive Selection) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MY_CONTRIBUTIONS.map((role) => {
            const isActive = role.id === activeRoleId;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setActiveRoleId(role.id)}
                className={`flex flex-col justify-between rounded-xl border p-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'border-[#0f213d] bg-[#0f213d] text-white'
                    : 'border-slate-200 bg-white text-[#0f213d] hover:border-blue-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        isActive ? 'text-blue-300' : 'text-blue-700'
                      }`}
                    >
                      {role.index}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                        isActive
                          ? 'bg-white/10 text-blue-200'
                          : 'bg-blue-50 text-blue-700'
                      }`}
                    >
                      {ROLE_ICONS[role.id]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold">{role.title}</h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isActive ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {role.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-current/15 pt-4">
                  {role.responsibilities.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2 text-sm ${
                        isActive ? 'text-blue-100' : 'text-slate-700'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isActive ? 'text-blue-300' : 'text-blue-600'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* Selected Contribution Workflow Breakdown */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-blue-700">
                Selected Area · {activeRole.index}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0f213d]">
                {activeRole.title} Workflow Details
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Select any card above to inspect workflow steps
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {activeRole.flowSteps.map((flow, idx) => (
              <div key={flow.step}>
                <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                  Step {idx + 1}
                </p>
                <h4 className="mt-1.5 font-display text-base font-semibold text-[#0f213d]">
                  {flow.step}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {flow.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
