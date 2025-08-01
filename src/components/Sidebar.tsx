import { useState } from 'react';
import { 
  User, 
  Calendar, 
  ClipboardList, 
  Brain, 
  FolderOpen, 
  FileText, 
  Video, 
  Lightbulb, 
  Dumbbell,
  LogOut,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [resourcesExpanded, setResourcesExpanded] = useState(false);

  const menuItems = [
    { id: 'profile', label: 'PERFIL', icon: User },
    { id: 'agenda', label: 'AGENDA', icon: Calendar },
    { id: 'symptoms', label: 'REGISTRO DE SÍNTOMAS', icon: ClipboardList },
    { id: 'therapies', label: 'TERAPIAS NO FARMACOLÓGICAS', icon: Brain },
  ];

  const resourceItems = [
    { id: 'articles', label: 'ARTÍCULOS', icon: FileText },
    { id: 'videos', label: 'VIDEOS', icon: Video },
    { id: 'guides', label: 'GUÍAS', icon: Lightbulb },
    { id: 'exercises', label: 'EJERCICIOS', icon: Dumbbell },
  ];

  return (
    <div className="bg-sidebar-bg text-sidebar-text w-64 h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-hover">
        <h1 className="text-xl font-bold">DASHBOARD</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        {/* Main menu items */}
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full text-left px-6 py-3 flex items-center space-x-3 hover:bg-sidebar-hover transition-colors ${
                activeView === item.id ? 'bg-sidebar-hover' : ''
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}

        {/* Resources section */}
        <div>
          <button
            onClick={() => setResourcesExpanded(!resourcesExpanded)}
            className={`w-full text-left px-6 py-3 flex items-center justify-between hover:bg-sidebar-hover transition-colors ${
              activeView === 'resources' ? 'bg-sidebar-hover' : ''
            }`}
          >
            <div className="flex items-center space-x-3">
              <FolderOpen size={20} />
              <span className="text-sm font-medium">RECURSOS</span>
            </div>
            {resourcesExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>

          {/* Expanded resources */}
          {resourcesExpanded && (
            <div className="ml-4">
              {resourceItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange('resources')}
                    className="w-full text-left px-6 py-2 flex items-center space-x-3 hover:bg-sidebar-hover transition-colors text-sm"
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {/* Logout button */}
      <div className="p-6 border-t border-sidebar-hover">
        <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors">
          <LogOut size={16} />
          <span>CERRAR SESIÓN</span>
        </button>
      </div>
    </div>
  );
}