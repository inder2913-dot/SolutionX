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
      case "solutions":
        return <SolutionsLibrary />;
      case "templates":
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-copy text-muted-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Templates Coming Soon</h3>
            <p className="text-muted-foreground">Pre-built solution templates and wizards will be available here.</p>
          </div>
        );
      case "workspace":
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-tools text-muted-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Solution Workspace</h3>
            <p className="text-muted-foreground">Interactive solution creation workspace will be available here.</p>
          </div>
        );
      case "reports":
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-chart-bar text-muted-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Reports & Analytics</h3>
            <p className="text-muted-foreground">Comprehensive reports and analytics will be available here.</p>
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
