import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface CheckboxGroupOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
  disabledReason?: string;
  group?: string;
}

export interface CheckboxGroupProps {
  options: CheckboxGroupOption[];
  value?: string[];
  onChange?: (value: string[]) => void;
  className?: string;
  maxVisible?: number;
  showMoreLabel?: string;
  showLessLabel?: string;
}

interface CheckboxGroupSection {
  key: string;
  label?: string;
  options: CheckboxGroupOption[];
}

const CHECKBOX_CSS = `
@keyframes bj-chk-pop {
  0% {
    opacity: 0;
    transform: rotate(-8deg) scale(0.3);
    filter: blur(3px);
  }
  65% {
    opacity: 1;
    transform: rotate(3deg) scale(1.12);
    filter: blur(0);
  }
  100% {
    opacity: 1;
    transform: rotate(0deg) scale(1);
    filter: blur(0);
  }
}
.bj-chk-icon-in {
  animation: bj-chk-pop 240ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@media (prefers-reduced-motion: reduce) {
  .bj-chk-icon-in {
    animation: none !important;
  }
}
`;

function buildSections(options: CheckboxGroupOption[]): CheckboxGroupSection[] {
  return options.reduce<CheckboxGroupSection[]>((sections, option, index) => {
    const label = option.group?.trim();
    const previousSection = sections.at(-1);

    if (previousSection && previousSection.label === label) {
      previousSection.options.push(option);
      return sections;
    }

    sections.push({
      key: label ? `${label}-${index}` : `section-${index}`,
      label,
      options: [option],
    });

    return sections;
  }, []);
}

function getOrderedValues(
  options: CheckboxGroupOption[],
  nextSelected: string[]
): string[] {
  const nextSet = new Set(nextSelected);
  const visibleValues = new Set(options.map((option) => option.value));

  const orderedVisibleValues = options
    .filter((option) => nextSet.has(option.value))
    .map((option) => option.value);

  const extraValues = nextSelected.filter((value) => !visibleValues.has(value));

  return [...orderedVisibleValues, ...extraValues];
}

/**
 * Groupe de cases à cocher fluide adapté au design system BJ Business.
 */
export function CheckboxGroup({
  options,
  value = [],
  onChange,
  className,
  maxVisible,
  showMoreLabel = "Afficher plus",
  showLessLabel = "Afficher moins",
}: CheckboxGroupProps) {
  const [optimisticValue, setOptimisticValue] = useState(value);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setOptimisticValue(value);
  }, [value]);

  const canCollapse =
    typeof maxVisible === "number" &&
    maxVisible > 0 &&
    options.length > maxVisible;

  const forcedExpanded =
    canCollapse &&
    !expanded &&
    options
      .slice(maxVisible)
      .some((option) => optimisticValue.includes(option.value));

  const isExpanded = expanded || forcedExpanded;
  const visibleOptions =
    canCollapse && !isExpanded ? options.slice(0, maxVisible) : options;
  const hiddenCount = canCollapse ? options.length - visibleOptions.length : 0;
  const sections = buildSections(visibleOptions);

  const toggle = (optionValue: string) => {
    const nextSelected = optimisticValue.includes(optionValue)
      ? optimisticValue.filter((v) => v !== optionValue)
      : [...optimisticValue, optionValue];
    const next = getOrderedValues(options, nextSelected);

    setOptimisticValue(next);
    onChange?.(next);
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <style>{CHECKBOX_CSS}</style>

      {sections.map((section) => (
        <div className="flex flex-col gap-1" key={section.key}>
          {section.label ? (
            <p className="px-3 pt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-noir/55">
              {section.label}
            </p>
          ) : null}

          {section.options.map((option) => {
            const checked = optimisticValue.includes(option.value);
            const disabled = option.disabled;

            return (
              <button
                key={option.value}
                type="button"
                role="checkbox"
                aria-checked={checked}
                disabled={disabled}
                onClick={() => toggle(option.value)}
                className={cn(
                  "group relative flex items-start gap-3.5 rounded-2xl px-4 py-3.5 text-left border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer active:scale-[0.988]",
                  checked
                    ? "border-terracotta/45 bg-terracotta/[0.06]"
                    : "border-noir/12 bg-white hover:bg-ivory-soft/80 hover:border-noir/25",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
                  "disabled:cursor-not-allowed disabled:opacity-50"
                )}
              >
                <span className="mt-0.5 flex h-[20px] w-[20px] shrink-0 items-center justify-center">
                  <span
                    className={cn(
                      "flex h-[20px] w-[20px] items-center justify-center rounded-[6px] transition-all duration-300 ease-[cubic-bezier(0.25,0.85,0.3,1)]",
                      checked
                        ? "border-0 bg-terracotta text-white shadow-sm"
                        : "border-2 border-noir/28 bg-white group-hover:border-noir/60"
                    )}
                  >
                    {checked ? (
                      <svg
                        viewBox="0 0 16 16"
                        className="bj-chk-icon-in h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3.2 8.4 6.5 11.7 12.8 4.8" />
                      </svg>
                    ) : null}
                  </span>
                </span>

                <span className="flex min-w-0 flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                  <span className="font-sans text-[14.5px] font-medium text-noir leading-snug">
                    {option.label}
                  </span>
                  {option.description && (
                    <span className="mt-0.5 text-[12.5px] leading-relaxed text-noir/62">
                      {option.description}
                    </span>
                  )}
                  {disabled && option.disabledReason ? (
                    <span className="mt-0.5 text-[11px] font-mono text-noir/50">
                      {option.disabledReason}
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      ))}

      {canCollapse && !forcedExpanded ? (
        <button
          type="button"
          onClick={() => setExpanded((previous) => !previous)}
          className="self-start rounded-md px-3 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.08em] text-noir/60 hover:text-noir transition-colors cursor-pointer"
        >
          {expanded ? showLessLabel : `${showMoreLabel} (${hiddenCount})`}
        </button>
      ) : null}
    </div>
  );
}

export default CheckboxGroup;
