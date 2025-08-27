import { useState, useEffect } from "react";
import Header from "@/components/header";
import NavigationTabs from "@/components/navigation-tabs";
import Dashboard from "@/components/dashboard";
import BOMsManagement from "@/components/boms-management";
import SolutionsLibrary from "@/components/solutions-library";
import TemplatesHub from "@/components/templates-hub";
import { Button } from "@/components/ui/button";
import { Copy, Plus } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    const handleNavigateToTab = (event: CustomEvent) => {
      setActiveTab(event.detail);
    };

    window.addEventListener('navigate-to-tab', handleNavigateToTab as EventListener);
    
    return () => {
      window.removeEventListener('navigate-to-tab', handleNavigateToTab as EventListener);
    };
  }, []);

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
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Project Plan</h2>
                <p className="text-muted-foreground mt-1">Project planning and timeline management</p>
              </div>
              <div className="mt-4 sm:mt-0 flex space-x-3">
                <Button variant="outline" onClick={() => {
                  const event = new CustomEvent('navigate-to-tab', { detail: 'templates' });
                  window.dispatchEvent(event);
                }} data-testid="button-start-from-template">
                  <Copy className="w-4 h-4 mr-2" />
                  Start from Template
                </Button>
                <Button data-testid="button-create-project-plan">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Project Plan
                </Button>
              </div>
            </div>
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-calendar text-muted-foreground text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Project Planning Dashboard</h3>
              <p className="text-muted-foreground">Advanced project planning features will be available here.</p>
            </div>
          </div>
        );
      case "presto":
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">PRESTO</h2>
                <p className="text-muted-foreground mt-1">Rapid automation and solution deployment</p>
              </div>
              <div className="mt-4 sm:mt-0 flex space-x-3">
                <Button variant="outline" onClick={() => {
                  const event = new CustomEvent('navigate-to-tab', { detail: 'templates' });
                  window.dispatchEvent(event);
                }} data-testid="button-start-from-template">
                  <Copy className="w-4 h-4 mr-2" />
                  Start from Template
                </Button>
                <Button data-testid="button-create-presto">
                  <Plus className="w-4 h-4 mr-2" />
                  Create PRESTO Solution
                </Button>
              </div>
            </div>
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-bolt text-muted-foreground text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">PRESTO Automation Platform</h3>
              <p className="text-muted-foreground">Quick deployment and automation features will be available here.</p>
            </div>
          </div>
        );
      case "templates":
        return <TemplatesHub />;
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
