import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface OnboardingStepItem {
  id: string;
  code: string;
  title: string;
  badge?: string;
  description: string;
  actionLabel: string;
  detailContent?: ReactNode;
}

export interface Onboarding01Props {
  heading?: string;
  steps: OnboardingStepItem[];
  defaultOpenId?: string;
  onActionClick?: (step: OnboardingStepItem) => void;
  className?: string;
}

function CircularProgress({
  completed,
  total,
}: {
  completed: number;
  total: number;
}) {
  const progress = total > 0 ? (completed / total) * 100 : 0;
  const strokeDashoffset = 100 - progress;

  return (
    <svg className="-rotate-90 shrink-0" height="16" viewBox="0 0 14 14" width="16" aria-hidden="true">
      <circle
        className="stroke-noir/15"
        cx="7"
        cy="7"
        fill="none"
        pathLength="100"
        r="5.5"
        strokeWidth="2"
      />
      <circle
        className="stroke-terracotta transition-all duration-300"
        cx="7"
        cy="7"
        fill="none"
        pathLength="100"
        r="5.5"
        strokeDasharray="100"
        strokeLinecap="round"
        strokeWidth="2"
        style={{ strokeDashoffset }}
      />
    </svg>
  );
}

function StepIndicator({ active, visited }: { active: boolean; visited: boolean }) {
  if (active || visited) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 w-5 h-5 rounded-full grid place-items-center shrink-0 transition-colors",
          active ? "bg-terracotta text-white" : "bg-noir text-white"
        )}
      >
        <svg
          viewBox="0 0 16 16"
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.5 8.5 6.5 11.5 12.5 5" />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="mt-0.5 w-5 h-5 rounded-full border-2 border-dashed border-noir/25 shrink-0"
    />
  );
}

export function Onboarding01({
  heading = "Formules d'accompagnement",
  steps,
  defaultOpenId,
  onActionClick,
  className,
}: Onboarding01Props) {
  const initialId = defaultOpenId ?? steps[0]?.id ?? null;
  const [openStepId, setOpenStepId] = useState<string | null>(initialId);
  const [visitedIds, setVisitedIds] = useState<string[]>(() =>
    initialId ? [initialId] : []
  );

  const visitedCount = visitedIds.length;

  const handleToggle = (stepId: string) => {
    setOpenStepId((prev) => (prev === stepId ? null : stepId));
    setVisitedIds((prev) => (prev.includes(stepId) ? prev : [...prev, stepId]));
  };

  return (
    <div
      className={cn(
        "w-full rounded-[24px] border border-noir/12 bg-white p-4 sm:p-5 text-noir shadow-card",
        className
      )}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
        <h2 className="font-display text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] text-noir">
          {heading}
        </h2>
        <div className="flex items-center gap-2 font-mono text-[11.5px] text-noir/65">
          <CircularProgress completed={visitedCount} total={steps.length} />
          <span>
            <strong className="text-noir">{visitedCount}</strong> / {steps.length} explorées
          </span>
        </div>
      </div>

      <div className="space-y-1">
        {steps.map((step, index) => {
          const isOpen = openStepId === step.id;
          const isVisited = visitedIds.includes(step.id);
          const isFirst = index === 0;
          const prevStep = steps[index - 1];
          const isPrevOpen = prevStep && openStepId === prevStep.id;
          const showBorderTop = !(isFirst || isOpen || isPrevOpen);

          return (
            <div
              key={step.id}
              className={cn(
                "transition-colors",
                showBorderTop && "border-t border-noir/10"
              )}
            >
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={() => handleToggle(step.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggle(step.id);
                  }
                }}
                className={cn(
                  "rounded-2xl transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta",
                  isOpen ? "bg-ivory-soft border border-noir/12" : "hover:bg-ivory-soft/50"
                )}
              >
                <div className="flex items-start justify-between gap-3 px-3.5 py-3.5">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <StepIndicator active={isOpen} visited={isVisited} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10.5px] font-semibold text-terracotta">
                          [{step.code}]
                        </span>
                        {step.badge && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-noir/50">
                            {step.badge}
                          </span>
                        )}
                      </div>
                      <h3
                        className={cn(
                          "mt-0.5 font-display text-[15.5px] font-semibold tracking-[-0.015em]",
                          isOpen ? "text-noir" : "text-noir/85"
                        )}
                      >
                        {step.title}
                      </h3>

                      {isOpen && (
                        <div className="mt-3 space-y-3.5 text-left">
                          <p className="text-[13.5px] leading-[1.6] text-noir/72">
                            {step.description}
                          </p>
                          {step.detailContent}
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onActionClick?.(step);
                              }}
                              className="bj-btn bj-btn-accent h-10 px-5 text-[13.5px]"
                            >
                              {step.actionLabel}
                              <svg
                                viewBox="0 0 16 16"
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M3 8h10M9 4l4 4-4 4" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 20 20"
                    className={cn(
                      "mt-1 w-4 h-4 shrink-0 text-noir/45 transition-transform duration-200",
                      isOpen && "rotate-90 text-terracotta"
                    )}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7.5 5 12.5 10l-5 5" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Onboarding01;
