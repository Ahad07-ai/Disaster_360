import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatCard from "@/components/disaster360/StatCard";
import { DemographicsPie, CompletionBar } from "@/components/disaster360/Charts";

export default function Analytics() {
  // Demo datasets – replace with API data later
  const participantsByDept = useMemo(
    () => [
      { name: "NDRF", value: 1240 },
      { name: "Police", value: 1730 },
      { name: "Health", value: 890 },
      { name: "SDRF", value: 760 },
      { name: "Others", value: 614 },
    ],
    [],
  );
  const completionMonthly = useMemo(
    () => [
      { name: "Jan", completed: 62 },
      { name: "Feb", completed: 75 },
      { name: "Mar", completed: 81 },
      { name: "Apr", completed: 88 },
      { name: "May", completed: 92 },
      { name: "Jun", completed: 96 },
    ],
    [],
  );

  const [state, setState] = useState("all");
  const [org, setOrg] = useState("all");
  const [period, setPeriod] = useState("last-90");
  const totals = useMemo(() => {
    const totalParticipants = participantsByDept.reduce((a, b) => a + b.value, 0);
    const statesCovered = 28;
    const trainings = 132;
    const completion = Math.round(
      (completionMonthly.reduce((a, b) => a + b.completed, 0) / (completionMonthly.length * 100)) * 100,
    );
    return { trainings, totalParticipants, statesCovered, completion };
  }, [participantsByDept, completionMonthly]);

  const [insight, setInsight] = useState<string>("");
  const generateInsight = () => {
    const topDept = participantsByDept.slice().sort((a, b) => b.value - a.value)[0];
    const improving = completionMonthly[completionMonthly.length - 1].completed - completionMonthly[0].completed;
    const undertrainedStates = ["Nagaland", "Sikkim", "Goa"]; // heuristic example
    const txt = `AI Insight (heuristic): ${totals.totalParticipants} participants across ${totals.statesCovered} states. ${topDept.name} has the highest participation (${topDept.value}). Completion improved by ${improving} points this period. Suggested focus: ${undertrainedStates.join(", ")}.`;
    setInsight(txt);
  };

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center gap-3">
        <Select value={state} onValueChange={setState}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="State" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All States</SelectItem>
            <SelectItem value="mh">Maharashtra</SelectItem>
            <SelectItem value="dl">Delhi</SelectItem>
            <SelectItem value="wb">West Bengal</SelectItem>
          </SelectContent>
        </Select>
        <Select value={org} onValueChange={setOrg}>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Organization" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="ndma">NDMA</SelectItem>
            <SelectItem value="sdma">SDMA</SelectItem>
            <SelectItem value="ati">ATI</SelectItem>
            <SelectItem value="ngo">NGO Partners</SelectItem>
          </SelectContent>
        </Select>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="Period" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="last-30">Last 30 days</SelectItem>
            <SelectItem value="last-90">Last 90 days</SelectItem>
            <SelectItem value="fy-2025">FY 2025</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard title="Trainings" value={totals.trainings} change={"+6%"} />
        <StatCard title="Participants" value={totals.totalParticipants} change={"+9%"} />
        <StatCard title="States" value={totals.statesCovered} change={"+2"} />
        <StatCard title="Completion" value={`${totals.completion}%`} change={"+4%"} />
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border bg-card p-4 md:col-span-1">
          <div className="text-sm font-medium">Participant Demographics</div>
          <DemographicsPie data={participantsByDept.map(d => ({ name: d.name, value: d.value }))} />
        </div>
        <div className="rounded-xl border bg-card p-4 md:col-span-2">
          <div className="text-sm font-medium">Monthly Completion</div>
          <CompletionBar data={completionMonthly} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border bg-card p-4 md:col-span-2">
          <div className="text-sm font-medium">Coverage Analysis</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Heatmaps and coverage gaps by state/organization will display here with drill-down in the full implementation.
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <li className="rounded-lg border p-3 text-sm">Top State by completions: Maharashtra</li>
            <li className="rounded-lg border p-3 text-sm">Top Performing Org: NDMA</li>
            <li className="rounded-lg border p-3 text-sm">Undertrained Region: Nagaland</li>
            <li className="rounded-lg border p-3 text-sm">Avg. Feedback Score: 4.3/5</li>
          </ul>
        </div>
        <div className="rounded-xl border bg-card p-4 md:col-span-1">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">AI Insights</div>
            <Button size="sm" onClick={generateInsight}>Generate</Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Connect your LLM key later for advanced summaries; this uses a local heuristic.</p>
          <div className="mt-3 rounded-lg border bg-background p-3 text-sm leading-relaxed min-h-24">
            {insight || "Click Generate to produce an automatic summary from current metrics."}
          </div>
        </div>
      </div>
    </section>
  );
}
