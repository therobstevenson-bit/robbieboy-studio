import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  /** Larger type for primary homepage bands */
  emphasis?: boolean;
};

export function SectionHeading({
  title,
  description,
  action,
  emphasis = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between ${emphasis ? "sm:gap-8" : ""}`}
    >
      <div className="max-w-2xl space-y-3">
        <h2
          className={
            emphasis
              ? "text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
              : "text-xl font-semibold tracking-tight text-zinc-100"
          }
        >
          {title}
        </h2>
        {description ? (
          <p className="max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-[0.9375rem]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
