import { useState } from "react";
import Header from "@/components/header";
import NavigationTabs from "@/components/navigation-tabs";
import Dashboard from "@/components/dashboard";
import BOMsManagement from "@/components/boms-management";
import SolutionsLibrary from "@/components/solutions-library";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "boms":
        return <BOMsManagement />;
      case "solution-deck":
        return <SolutionsLibrary />;
      case "project-plan":
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-calendar text-muted-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Project Plan</h3>
            <p className="text-muted-foreground">Project planning and timeline management will be available here.</p>
          </div>
        );
      case "presto":
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-bolt text-muted-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">PRESTO</h3>
            <p className="text-muted-foreground">PRESTO automation and quick solutions will be available here.</p>
          </div>
        );
      case "accounts":
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-building text-muted-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Accounts/Deals</h3>
            <p className="text-muted-foreground">Account management and deal tracking will be available here.</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderTabContent()}
      </main>
    </div>
  );
}
