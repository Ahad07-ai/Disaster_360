import { Check } from "lucide-react";

const FEATURES = [
  { label: "Real-Time Training Data Capture" },
  { label: "GIS-Based Visualization" },
  { label: "AI-Driven Insights & Alerts" },
  { label: "Secure Data Layer (AES/DPDPA)" },
  { label: "Partner Integration (SDMAs, NGOs)" },
  { label: "Report Generation & Impact Analysis" },
  { label: "Multi-Level User Access" },
  { label: "Offline Data Entry Support" },
];

export default function FeatureChecklist() {
  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {FEATURES.map((f, i) => (
          <div key={f.label} className={`flex items-center justify-between gap-3 border-b p-4 ${i % 2 === 0 ? 'bg-muted/40' : 'bg-card'}`}>
            <div className="text-sm font-medium">{f.label}</div>
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
              <Check className="h-4 w-4" />
              Ready
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
