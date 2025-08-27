import { 
  BarChart3, 
  FileText, 
  Lightbulb, 
  Copy, 
  Wrench, 
  Gauge 
} from "lucide-react";

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function NavigationTabs({ activeTab, onTabChange }: NavigationTabsProps) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Gauge },
    { id: "boms", label: "BOMs", icon: FileText },
    { id: "solutions", label: "Solutions", icon: Lightbulb },
    { id: "templates", label: "Templates", icon: Copy },
    { id: "workspace", label: "Workspace", icon: Wrench },
    { id: "reports", label: "Reports", icon: BarChart3 },
  ];

  return (
    <nav className="bg-card border-b border-border" data-testid="navigation-tabs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 py-3">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all hover:bg-muted ${
                activeTab === id
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground"
              }`}
              data-testid={`tab-${id}`}
            >
              <Icon className="w-4 h-4 mr-2 inline" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
