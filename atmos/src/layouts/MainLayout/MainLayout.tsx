import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import type { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
   search: string;
  setSearch: (value: string) => void;
}

function MainLayout({ children, search, setSearch }: MainLayoutProps) {

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header search={search} setSearch={setSearch} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

export default MainLayout;
