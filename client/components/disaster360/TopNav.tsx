import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import RoleSelector from "@/components/disaster360/RoleSelector";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/map", label: "GIS Map" },
  { to: "/trainings", label: "Trainings" },
  { to: "/analytics", label: "Analytics" },
  { to: "/reports", label: "Reports" },
];

export default function TopNav() {
  const location = useLocation();
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-40 border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="https://cdn.builder.io/api/v1/image/assets%2F0797f9828e754a1d8b2f4b0c6fba808b%2F0b9fbcf3e5b64473b6b7c172b8938ee5?format=webp&width=800" alt="Disaster360 logo" className="size-9 rounded-md object-cover" />
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight text-lg">Disaster360</div>
            <div className="text-xs text-muted-foreground">NDMA Training & Monitoring</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive || location.pathname === item.to
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <RoleSelector />
          {user ? (
            <>
              <span className="hidden sm:inline rounded-full bg-accent px-3 py-1 text-xs">{user.name}</span>
              <Button size="sm" variant="outline" onClick={logout}>Logout</Button>
            </>
          ) : (
            <>
              <Button asChild size="sm" variant="outline"><Link to="/login">Log in</Link></Button>
              <Button asChild size="sm"><Link to="/signup">Sign up</Link></Button>
            </>
          )}
          <Button asChild variant="secondary" size="sm">
            <a href="#open-preview" title="Preview is not a production link">Preview</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
