import type { ProjectStatus } from "@/data/projects";

const projectStyles: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  experiment: {
    label: "Experiment",
    className:
      "border-amber-500/35 bg-amber-500/10 text-amber-200/90",
  },
  active: {
    label: "Active",
    className: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200/90",
  },
  paused: {
    label: "Paused",
    className: "border-zinc-500/35 bg-zinc-500/10 text-zinc-300",
  },
  shipped: {
    label: "Shipped",
    className: "border-sky-500/35 bg-sky-500/10 text-sky-200/90",
  },
};

const noteStyles = {
  draft: {
    label: "Draft",
    className: "border-zinc-500/35 bg-zinc-500/10 text-zinc-300",
  },
  published: {
    label: "Published",
    className: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200/90",
  },
  archived: {
    label: "Archived",
    className: "border-zinc-600/35 bg-zinc-600/10 text-zinc-400",
  },
} as const;

type StatusBadgeProps =
  | { variant: "project"; status: ProjectStatus }
  | { variant: "note"; status: keyof typeof noteStyles };

export function StatusBadge(props: StatusBadgeProps) {
  if (props.variant === "project") {
    const cfg = projectStyles[props.status];
    return (
      <span
        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${cfg.className}`}
      >
        {cfg.label}
      </span>
    );
  }
  const cfg = noteStyles[props.status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${cfg.className}`}
    >
      {cfg.label}
    </span>
  );
}
