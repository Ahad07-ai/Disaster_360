import { ReactNode } from "react";

export default function StatCard({
  title,
  value,
  change,
  icon,
}: {
  title: string;
  value: string | number;
  change?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">{title}</div>
        {icon}
      </div>
      <div className="mt-2 text-2xl font-bold tracking-tight">{value}</div>
      {change ? (
        <div className={`mt-1 text-xs ${change.startsWith("+") ? "text-emerald-600" : "text-rose-600"}`}>
          {change} vs last period
        </div>
      ) : null}
    </div>
  );
}
