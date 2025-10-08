import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatCard from "@/components/disaster360/StatCard";
import { exportToCSV } from "@/utils/export";

export default function Reports() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [period, setPeriod] = useState("last-90");
  const [scope, setScope] = useState("org");

  const baseStateRows = useMemo(
    () => [
      { label: "Maharashtra", trainings: 26, participants: 980, completion: 94 },
      { label: "Gujarat", trainings: 18, participants: 720, completion: 91 },
      { label: "Delhi", trainings: 12, participants: 530, completion: 89 },
      { label: "Nagaland", trainings: 4, participants: 120, completion: 63 },
    ],
    [],
  );
  const baseOrgRows = useMemo(
    () => [
      { label: "NDMA", trainings: 32, participants: 1320, completion: 95 },
      { label: "SDMAs", trainings: 20, participants: 760, completion: 90 },
      { label: "ATIs", trainings: 14, participants: 540, completion: 88 },
      { label: "NGO Partners", trainings: 10, participants: 430, completion: 85 },
    ],
    [],
  );

  const multiplier = period === "last-30" ? 0.5 : period === "fy-2025" ? 1.6 : 1;
  const rows = (scope === "org" ? baseOrgRows : baseStateRows).map(r => ({
    ...r,
    trainings: Math.round(r.trainings * multiplier),
    participants: Math.round(r.participants * multiplier),
    completion: Math.max(60, Math.min(98, Math.round(r.completion + (multiplier-1)*5))),
  }));

  const totals = useMemo(() => ({
    trainings: rows.reduce((a, r) => a + r.trainings, 0),
    participants: rows.reduce((a, r) => a + r.participants, 0),
    avgCompletion: Math.round(rows.reduce((a, r) => a + r.completion, 0) / rows.length),
  }), [rows]);

  const printPDF = () => {
    if (containerRef.current) window.print();
  };

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]"><SelectValue placeholder="Reporting Period" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="last-30">Last 30 days</SelectItem>
              <SelectItem value="last-90">Last 90 days</SelectItem>
              <SelectItem value="fy-2025">FY 2025</SelectItem>
            </SelectContent>
          </Select>
          <Select value={scope} onValueChange={setScope}>
            <SelectTrigger className="w-[180px]"><SelectValue placeholder="Scope" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="national">By State</SelectItem>
              <SelectItem value="org">By Organization</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => exportToCSV(rows, scope === 'org' ? "report-org-summary" : "report-state-summary")}>Export CSV</Button>
          <Button variant="outline" onClick={printPDF}>Generate PDF</Button>
        </div>
      </div>

      <div ref={containerRef} className="mt-6 space-y-6 print:p-0">
        <div className="rounded-xl border bg-card p-6">
          <h1 className="text-2xl font-bold tracking-tight">NDMA Training Performance Report</h1>
          <p className="mt-2 text-sm text-muted-foreground">Period: {period.replace('-', ' ')} • Scope: {scope === 'org' ? 'By Organization' : 'By State'}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard title="Total Trainings" value={totals.trainings} />
          <StatCard title="Total Participants" value={totals.participants} />
          <StatCard title="Avg. Completion" value={`${totals.avgCompletion}%`} />
        </div>

        <div className="overflow-auto rounded-xl border">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">{scope === 'org' ? 'Organization' : 'State'}</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Trainings</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Participants</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Completion %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {rows.map((r, idx) => (
                <tr key={idx} className="hover:bg-accent/50">
                  <td className="px-4 py-3 font-medium">{r.label}</td>
                  <td className="px-4 py-3">{r.trainings}</td>
                  <td className="px-4 py-3">{r.participants}</td>
                  <td className="px-4 py-3">{r.completion}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border bg-card p-6">
          <h2 className="text-lg font-semibold">Observations</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground space-y-1">
            <li>{scope === 'org' ? 'NDMA' : 'Maharashtra'} currently leads.</li>
            <li>Performance scales with the selected period; shorter windows reduce totals.</li>
            <li>Use filters above to tailor your export and PDF.</li>
          </ul>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        For automated emailing or scheduling, connect Zapier for workflows and Netlify/Vercel for deployments via the MCPs.
      </p>
    </section>
  );
}
