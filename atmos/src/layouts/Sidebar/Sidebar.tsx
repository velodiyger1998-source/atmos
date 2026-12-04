import { NavLink } from "react-router";

import {
  Cloud,
  LayoutDashboard,
  CalendarDays,
  Map,
  ChartNoAxesColumn,
  Heart,
  Wind,
  Settings,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Forecast", path: "/forecast", icon: CalendarDays },
  { label: "Weather Map", path: "/map", icon: Map },
  { label: "Compare Cities", path: "/compare", icon: ChartNoAxesColumn },
  { label: "Favorites", path: "/favorites", icon: Heart },
  { label: "Air Quality", path: "/air-quality", icon: Wind },
  { label: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="min-h-screen w-64 shrink-0 border-r border-blue-900/40 bg-[#0B1629] p-6 text-white">
      <div className="mb-10 flex items-center gap-3">
        <Cloud size={32} className="text-blue-400" />

        <div>
          <h2 className="text-2xl font-bold">ATMOS</h2>
          <p className="text-xs text-slate-400">Weather Intelligence</p>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl p-3 transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
