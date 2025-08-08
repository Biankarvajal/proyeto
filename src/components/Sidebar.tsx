import { FC } from "react";

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export const Sidebar: FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const menuItems = [
    { label: "Recordatorios", value: "agenda" },
    { label: "Recursos", value: "resources" },
    { label: "Mi paciente", value: "profile" },
  
   
  ];

  return (
    <div className="w-64 min-h-screen bg-sidebar DEFAULT text-sidebar-foreground border-r border-sidebar-border p-6 flex flex-col justify-between font-inter">
      <nav className="space-y-4">
        <h2 className="text-2xl font-bold mb-6 text-sidebar.primary tracking-tight">
          LuminMind
        </h2>

        {menuItems.map((item) => (
          <button
            key={item.value}
            onClick={() => onViewChange(item.value)}
            className={`w-full text-left px-4 py-2 rounded-md text-sm transition-all ${
              activeView === item.value
                ? "bg-sidebar.accent text-sidebar.accent-foreground font-semibold shadow"
                : "hover:bg-sidebar.primary hover:text-sidebar.primary-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="pt-8">
        <button
          onClick={() => onViewChange("logout")}
          className="w-full px-4 py-2 bg-destructive text-destructive-foreground rounded-md text-sm font-medium hover:opacity-90 transition"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};
