import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, UserRound, Settings, MapPinned, Compass } from "lucide-react";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/saved-trips", label: "Saved Trips", icon: MapPinned },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
];

const Sidebar = () => {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-100 bg-white px-4 py-6 dark:bg-ocean-900 dark:border-white/10 lg:flex">
      <div className="mb-8 flex items-center gap-2 px-2">
        <Compass className="h-6 w-6 text-ocean-600" />
        <span className="font-display text-base font-bold text-slate-800 dark:text-white">TourSafe AI</span>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-ocean-600 text-white shadow-soft"
                  : "text-slate-600 hover:bg-ocean-50 dark:text-slate-300 dark:hover:bg-white/5"
              }`
            }
          >
            <Icon className="h-4.5 w-4.5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
