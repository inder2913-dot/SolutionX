import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Copy, 
  Lightbulb, 
  Settings,
  Calendar,
  Zap
} from "lucide-react";
import BOMTemplates from "@/components/bom-templates";

export default function TemplatesHub() {
  const [activeSubTab, setActiveSubTab] = useState("bom-templates");

  const comingSoonFeatures = [
    {
      id: "solution-deck",
      title: "Solution Deck",
      description: "Pre-built solution architectures and frameworks",
      icon: Lightbulb,
      color: "bg-primary/10 text-primary"
    },
    {
      id: "project-plan", 
      title: "Project Plan",
      description: "Complete project planning templates and workflows",
      icon: Calendar,
      color: "bg-secondary/10 text-secondary"
    },
    {
      id: "presto",
      title: "PRESTO",
      description: "Rapid automation and deployment templates",
      icon: Zap,
      color: "bg-green-100 text-green-600"
    }
  ];

  const renderComingSoon = (feature: typeof comingSoonFeatures[0]) => {
    const Icon = feature.icon;
    return (
      <div className="text-center py-12" data-testid={`coming-soon-${feature.id}`}>
        <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
          <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
        <p className="text-muted-foreground mb-4">{feature.description}</p>
        <Button variant="outline" disabled>
          Coming Soon
        </Button>
      </div>
    );
  };

  return (
    <div className="space-y-6" data-testid="templates-hub-main">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Templates Hub</h2>
          <p className="text-muted-foreground mt-1">Pre-built templates and wizards to accelerate your projects</p>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4" data-testid="templates-sub-tabs">
          <TabsTrigger value="bom-templates" data-testid="tab-bom-templates">
            <FileText className="w-4 h-4 mr-2" />
            BOMs
          </TabsTrigger>
          <TabsTrigger value="solution-deck" data-testid="tab-solution-deck">
            <Lightbulb className="w-4 h-4 mr-2" />
            Solution Deck
          </TabsTrigger>
          <TabsTrigger value="project-plan" data-testid="tab-project-plan">
            <Calendar className="w-4 h-4 mr-2" />
            Project Plan
          </TabsTrigger>
          <TabsTrigger value="presto" data-testid="tab-presto">
            <Zap className="w-4 h-4 mr-2" />
            PRESTO
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bom-templates" className="space-y-6">
          <BOMTemplates />
        </TabsContent>

        <TabsContent value="solution-deck" className="space-y-6">
          {renderComingSoon(comingSoonFeatures[0])}
        </TabsContent>

        <TabsContent value="project-plan" className="space-y-6">
          {renderComingSoon(comingSoonFeatures[1])}
        </TabsContent>

        <TabsContent value="presto" className="space-y-6">
          {renderComingSoon(comingSoonFeatures[2])}
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-testid="templates-stats">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Available Templates</p>
                <p className="text-2xl font-bold text-foreground">8</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Copy className="text-primary w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Templates Used</p>
                <p className="text-2xl font-bold text-foreground">24</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Settings className="text-secondary w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Time Saved</p>
                <p className="text-2xl font-bold text-foreground">156h</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Copy className="text-green-600 w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}