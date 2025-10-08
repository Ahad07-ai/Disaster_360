import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { exportToCSV } from "@/utils/export";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import StatCard from "@/components/disaster360/StatCard";
import { INDIA_STATES } from "@/data/india-states";
import { secureGet, secureSet } from "@/utils/security";
import { toast } from "sonner";

import { useEffect } from "react";

export default function Trainings() {
  const initial = useMemo(
    () => [
      { title: "Incident Command System", type: "Workshop", organizer: "NDMA", state: "Delhi", start: "2025-01-12", end: "2025-01-14", participants: 120, outcomes: "ICS protocols adopted" },
      { title: "Urban Flood Response", type: "Training", organizer: "SDMA", state: "Maharashtra", start: "2025-02-03", end: "2025-02-05", participants: 90, outcomes: "Improved coordination" },
      { title: "Earthquake Drill", type: "Drill", organizer: "ATI", state: "Gujarat", start: "2025-03-10", end: "2025-03-11", participants: 150, outcomes: "Rapid response tested" },
    ],
    [],
  );
  const [rows, setRows] = useState(initial);
  const [query, setQuery] = useState("");

  // load persisted
  useEffect(() => {
    (async () => {
      const saved = await secureGet<typeof initial>("trainings");
      if (saved && Array.isArray(saved) && saved.length) setRows(saved);
    })();
  }, []);
  // persist on change
  useEffect(() => {
    (async () => {
      await secureSet("trainings", rows);
    })();
  }, [rows]);
  const [fType, setFType] = useState("all");
  const [fOrg, setFOrg] = useState("all");
  const [fState, setFState] = useState("all");

  const filtered = useMemo(() => rows.filter(r =>
    (fType === "all" || r.type === fType) &&
    (fOrg === "all" || r.organizer === fOrg) &&
    (fState === "all" || r.state === INDIA_STATES.find(s => s.code === fState)?.name) &&
    (query.trim() === "" || r.title.toLowerCase().includes(query.toLowerCase()))
  ), [rows, fType, fOrg, fState, query]);

  const totals = useMemo(() => ({
    trainings: filtered.length,
    participants: filtered.reduce((a, r) => a + r.participants, 0),
    avgSize: filtered.length ? Math.round(filtered.reduce((a, r) => a + r.participants, 0) / filtered.length) : 0,
  }), [filtered]);

  const selectedState = useMemo(() => fState !== 'all' ? INDIA_STATES.find(s=>s.code===fState) : null, [fState]);

  // Add training dialog state
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", type: "Training", organizer: "NDMA", state: "Delhi", start: "", end: "", participants: 50, outcomes: "" });

  function submitNew() {
    if (!navigator.onLine) {
      toast("Saved offline", { description: "This training will sync when online." });
    } else {
      toast("Training added", { description: form.title });
    }
    setRows([{ ...form }, ...rows]);
    setOpen(false);
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight">Trainings</h1>
        <div className="flex items-center gap-2">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Add Training</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Training</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3">
                <div>
                  <label className="text-sm">Title</label>
                  <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm">Type</label>
                    <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {['Training','Workshop','Drill','Seminar'].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm">Organizer</label>
                    <Select value={form.organizer} onValueChange={(v) => setForm({ ...form, organizer: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {['NDMA','SDMA','ATI','NGO'].map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <label className="text-sm">State</label>
                  <Select value={INDIA_STATES.find(s=>s.name===form.state)?.code || 'DL'} onValueChange={(v) => setForm({ ...form, state: INDIA_STATES.find(s=>s.code===v)!.name })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {INDIA_STATES.map(s => <SelectItem key={s.code} value={s.code}>{s.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm">Start</label>
                    <Input type="date" value={form.start} onChange={(e)=>setForm({...form,start:e.target.value})} />
                  </div>
                  <div>
                    <label className="text-sm">End</label>
                    <Input type="date" value={form.end} onChange={(e)=>setForm({...form,end:e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm">Participants</label>
                    <Input type="number" value={form.participants} onChange={(e)=>setForm({...form,participants: Number(e.target.value)})} />
                  </div>
                  <div>
                    <label className="text-sm">Outcomes</label>
                    <Input value={form.outcomes} onChange={(e)=>setForm({...form,outcomes:e.target.value})} />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={submitNew}>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button onClick={() => exportToCSV(filtered, "trainings")}>Export CSV</Button>
          <Button variant="outline" onClick={() => window.print()}>Download PDF</Button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard title="Total Trainings" value={totals.trainings} />
        <StatCard title="Participants" value={totals.participants} />
        <StatCard title="Avg. Batch Size" value={totals.avgSize} />
        <StatCard title="Upcoming" value={rows.filter(r=>r.start>=new Date().toISOString().slice(0,10)).length} />
      </div>

      {selectedState ? (
        <div className="mt-4 rounded-xl border bg-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">{selectedState.name} — Summary</h2>
              <p className="text-xs text-muted-foreground">Capital: {selectedState.capital}</p>
            </div>
            <span className="rounded-full bg-brand-saffron/15 px-3 py-1 text-xs font-medium text-brand-saffron">State filter active</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border p-3 text-sm"><div className="text-muted-foreground">Planned Trainings</div><div className="text-xl font-bold">{selectedState.trainings}</div></div>
            <div className="rounded-lg border p-3 text-sm"><div className="text-muted-foreground">Participants</div><div className="text-xl font-bold">{selectedState.participants}</div></div>
            <div className="rounded-lg border p-3 text-sm"><div className="text-muted-foreground">Completion</div><div className="text-xl font-bold">{selectedState.completion}%</div></div>
            <div className="rounded-lg border p-3 text-sm"><div className="text-muted-foreground">Lead Org</div><div className="text-xl font-bold">NDMA</div></div>
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="w-full sm:w-auto">
          <Input placeholder="Search title..." value={query} onChange={(e)=>setQuery(e.target.value)} />
        </div>
        <Select value={fType} onValueChange={setFType}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>
            {['all','Training','Workshop','Drill','Seminar'].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={fOrg} onValueChange={setFOrg}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Organizer" /></SelectTrigger>
          <SelectContent>
            {['all','NDMA','SDMA','ATI','NGO'].map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={fState} onValueChange={setFState}>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="State" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All States</SelectItem>
            {INDIA_STATES.map(s => <SelectItem key={s.code} value={s.code}>{s.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-4 overflow-auto rounded-xl border">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted/50">
            <tr>
              {[
                "Title",
                "Type",
                "Organizer",
                "State",
                "Start",
                "End",
                "Participants",
                "Outcomes",
              ].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {filtered.length === 0 ? (
              <tr>
                <td className="px-4 py-8 text-center text-sm text-muted-foreground" colSpan={8}>
                  No trainings found{selectedState ? ` for ${selectedState.name}` : ''}. Use Add Training to create one.
                </td>
              </tr>
            ) : (
              filtered.map((r, idx) => (
                <tr key={idx} className="hover:bg-accent/50">
                  <td className="px-4 py-3 font-medium">{r.title}</td>
                  <td className="px-4 py-3">{r.type}</td>
                  <td className="px-4 py-3">{r.organizer}</td>
                  <td className="px-4 py-3">{r.state}</td>
                  <td className="px-4 py-3">{r.start}</td>
                  <td className="px-4 py-3">{r.end}</td>
                  <td className="px-4 py-3">{r.participants}</td>
                  <td className="px-4 py-3">{r.outcomes}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Manage participants (department, designation, gender, feedback, certificate status) in the detailed view — coming next.
      </p>
    </section>
  );
}
