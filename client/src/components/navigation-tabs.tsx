import { 
  Gauge,
  FileText, 
  Lightbulb, 
  Calendar,
  Zap,
  Copy,
  Building2
} from "lucide-react";

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function NavigationTabs({ activeTab, onTabChange }: NavigationTabsProps) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Gauge },
    { id: "boms", label: "BOMs", icon: FileText },
    { id: "solution-deck", label: "Solution Deck", icon: Lightbulb },
    { id: "project-plan", label: "Project Plan", icon: Calendar },
    { id: "presto", label: "PRESTO", icon: Zap },
    { id: "templates", label: "Templates", icon: Copy },
    { id: "accounts", label: "Accounts/Deals", icon: Building2 },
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
