import { useMemo, useState } from "react";
import MapEmbed from "@/components/disaster360/MapEmbed";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INDIA_STATES, StateInfo } from "@/data/india-states";

export default function Map() {
  const [stateCode, setStateCode] = useState<string>("all");
  const [selected, setSelected] = useState<StateInfo | null>(null);
  const states = useMemo(() => INDIA_STATES, []);

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Select value={stateCode} onValueChange={setStateCode}>
          <SelectTrigger className="w-[220px]"><SelectValue placeholder="Filter by State" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All States</SelectItem>
            {states.map((s) => (
              <SelectItem key={s.code} value={s.code}>{s.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Organization" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="ndma">NDMA</SelectItem>
            <SelectItem value="sdma">SDMA</SelectItem>
            <SelectItem value="ati">ATI</SelectItem>
            <SelectItem value="ngo">NGO Partners</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Theme" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="floods">Floods</SelectItem>
            <SelectItem value="earthquakes">Earthquakes</SelectItem>
            <SelectItem value="fires">Fires</SelectItem>
            <SelectItem value="cyclones">Cyclones</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <MapEmbed height={520} filterStateCode={stateCode === "all" ? null : stateCode} onStateClick={setSelected} />

      {selected ? (
        <div className="mt-4 rounded-xl border bg-card p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">{selected.name}</h2>
              <p className="text-xs text-muted-foreground">Capital: {selected.capital}</p>
            </div>
            <span className="rounded-full bg-brand-saffron/15 px-3 py-1 text-xs font-medium text-brand-saffron">Selected</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border p-3 text-sm"><div className="text-muted-foreground">Trainings</div><div className="text-xl font-bold">{selected.trainings}</div></div>
            <div className="rounded-lg border p-3 text-sm"><div className="text-muted-foreground">Participants</div><div className="text-xl font-bold">{selected.participants}</div></div>
            <div className="rounded-lg border p-3 text-sm"><div className="text-muted-foreground">Completion</div><div className="text-xl font-bold">{selected.completion}%</div></div>
            <div className="rounded-lg border p-3 text-sm"><div className="text-muted-foreground">Org Lead</div><div className="text-xl font-bold">NDMA</div></div>
          </div>
        </div>
      ) : null}

      <p className="mt-3 text-sm text-muted-foreground">
        Click a pin on the map to view a state's details. The full GIS will support polygons, heatmaps, and drill-downs.
      </p>
    </section>
  );
}
