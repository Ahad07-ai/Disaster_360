import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const roles = [
  { id: "ndma", label: "NDMA Super Admin" },
  { id: "sdma", label: "SDMA Admin" },
  { id: "ati", label: "ATI" },
  { id: "ngo", label: "NGO Partner" },
];

export default function RoleSelector() {
  const [role, setRole] = useState<string>(() => localStorage.getItem("d360_role") || roles[0].id);
  const current = roles.find((r) => r.id === role) || roles[0];
  return (
    <div className="flex items-center gap-2">
      <span className="hidden md:inline text-xs text-muted-foreground">Role</span>
      <Select
        value={role}
        onValueChange={(v) => {
          setRole(v);
          localStorage.setItem("d360_role", v);
        }}
      >
        <SelectTrigger className="h-9 w-[180px]">
          <SelectValue placeholder="Select role" />
        </SelectTrigger>
        <SelectContent>
          {roles.map((r) => (
            <SelectItem key={r.id} value={r.id}>
              {r.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="hidden sm:inline text-xs rounded-full bg-brand-saffron/15 text-brand-saffron px-2 py-1 font-medium">
        {current.label}
      </span>
    </div>
  );
}
