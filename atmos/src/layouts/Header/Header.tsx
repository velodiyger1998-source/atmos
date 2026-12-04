import { Search, Bell } from "lucide-react";

interface HeaderProps {
  search: string;
  setSearch: (value: string) => void;
}

function Header({ search, setSearch }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-6 border-b border-blue-900/30 bg-[#0B1629] px-6 py-4">
      <div className="flex max-w-xl flex-1 items-center gap-3 rounded-2xl border border-blue-900/40 bg-[#11213A] px-4 py-3 focus-within:border-blue-500">
        <Search size={20} className="text-blue-400" />

        <input
          type="text"
          placeholder="Search for a city..."
          aria-label="Search for a city"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full min-w-0 bg-transparent text-white outline-none placeholder:text-slate-500"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell size={20} className="text-slate-400" />

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold">
          V
        </div>
      </div>
    </header>
  );
}

export default Header;
