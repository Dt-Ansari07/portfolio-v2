import { kpiStats } from "@/content/profile";

/** Every number here is sourced from the resume; see src/content/profile.ts. */
export function KpiStrip() {
  return (
    <dl
      className="divide-line border-line bg-surface/60 grid grid-cols-2 divide-y rounded-lg border backdrop-blur sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      aria-label="Key career metrics"
    >
      {kpiStats.map((stat) => (
        <div
          key={stat.cell}
          className="hover:bg-accent-soft flex flex-col-reverse justify-end p-5 transition-colors"
        >
          <dt className="text-fg-muted mt-1 text-xs">{stat.label}</dt>
          <dd className="tabular text-fg-strong font-mono text-3xl font-semibold sm:text-4xl">
            {stat.value}
            <span className="text-accent">{stat.unit}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
