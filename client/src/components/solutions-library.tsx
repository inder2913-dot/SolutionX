import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Copy, 
  Cloud, 
  Brain, 
  Smartphone, 
  Lightbulb,
  ArrowRight
} from "lucide-react";

interface SolutionItem {
  id: string;
  name: string;
  description: string;
  category: string;
  ownerId: string;
  ownerName: string;
  status: string;
  tags: string[];
  updatedAt: string;
}

export default function SolutionsLibrary() {
  const { data: solutions = [], isLoading } = useQuery<SolutionItem[]>({
    queryKey: ["/api/solutions"],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 hover:bg-green-200";
      case "in_progress":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      case "draft":
        return "bg-gray-100 text-gray-800 hover:bg-gray-200";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  const formatStatus = (status: string) => {
    switch (status) {
      case "in_progress":
        return "In Progress";
      case "active":
        return "Active";
      case "draft":
        return "Draft";
      default:
        return status;
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };

  const categories = [
    {
      name: "Cloud Solutions",
      description: "Migration, modernization, and cloud-native architectures",
      icon: Cloud,
      color: "bg-primary/10 text-primary",
      count: solutions.filter(s => s.category === "Cloud Solutions").length
    },
    {
      name: "AI & Analytics", 
      description: "Machine learning, data analytics, and AI platforms",
      icon: Brain,
      color: "bg-secondary/10 text-secondary",
      count: solutions.filter(s => s.category === "AI & Analytics").length
    },
    {
      name: "Digital Experience",
      description: "Mobile apps, web platforms, and user experiences", 
      icon: Smartphone,
      color: "bg-green-100 text-green-600",
      count: solutions.filter(s => s.category === "Digital Experience").length
    }
  ];

  if (isLoading) {
    return (
      <div className="space-y-6" data-testid="solutions-loading">
        <div className="h-8 bg-muted rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-muted rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="solutions-main">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Solutions Library</h2>
          <p className="text-muted-foreground mt-1">Browse, create, and manage solution architectures</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Button data-testid="button-new-solution">
            <Plus className="w-4 h-4 mr-2" />
            New Solution
          </Button>
          <Button variant="outline" onClick={() => {
            const event = new CustomEvent('navigate-to-tab', { detail: 'templates' });
            window.dispatchEvent(event);
          }} data-testid="button-from-template">
            <Copy className="w-4 h-4 mr-2" />
            From Template
          </Button>
        </div>
      </div>

      {/* Solution Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-testid="solution-categories">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Card 
              key={category.name} 
              className="hover-lift cursor-pointer" 
              data-testid={`category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{category.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {category.count} solution{category.count !== 1 ? 's' : ''}
                  </span>
                  <ArrowRight className="w-4 h-4 text-primary" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Solutions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Solutions</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="recent-solutions">
            {solutions.map((solution) => (
              <Card 
                key={solution.id} 
                className="hover-lift cursor-pointer border border-border"
                data-testid={`solution-${solution.id}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Lightbulb className="text-primary w-5 h-5" />
                    </div>
                    <Badge className={getStatusColor(solution.status)}>
                      {formatStatus(solution.status)}
                    </Badge>
                  </div>
                  <h4 className="text-base font-medium text-foreground mb-2">{solution.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{solution.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Updated {formatTime(solution.updatedAt)}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-muted-foreground">{solution.ownerName}</span>
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-primary-foreground text-xs">
                          {solution.ownerName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {solutions.length === 0 && (
              <div className="col-span-2 text-center py-8">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No solutions yet</h3>
                <p className="text-muted-foreground mb-4">Create your first solution to get started.</p>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Solution
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
