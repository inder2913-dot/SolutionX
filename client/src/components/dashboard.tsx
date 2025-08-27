import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  FileText, 
  Copy, 
  Lightbulb, 
  Users, 
  Trophy,
  TrendingUp
} from "lucide-react";

interface DashboardStats {
  activeSolutions: number;
  bomsCreated: number;
  teamCollaboration: number;
  successRate: string;
  totalProjects: number;
  recentActivities: Array<{
    id: string;
    type: string;
    title: string;
    time: string;
    icon: string;
  }>;
}

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/stats"],
  });

  if (isLoading) {
    return (
      <div className="space-y-8" data-testid="dashboard-loading">
        <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 animate-pulse h-32"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-card p-6 rounded-xl border border-border animate-pulse h-32"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8" data-testid="dashboard-main">
      {/* Welcome Section */}
      <div className="hexaware-gradient rounded-xl p-6 text-primary-foreground" data-testid="dashboard-welcome">
        <h2 className="text-2xl font-bold mb-2">Welcome back, John!</h2>
        <p className="text-primary-foreground/90">Ready to create amazing solutions? Here's what's happening in your workspace.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="dashboard-stats">
        <Card className="hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Active Solutions</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-active-solutions">
                  {stats?.activeSolutions || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Lightbulb className="text-primary w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">+12%</span>
              <span className="text-muted-foreground ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">BOMs Created</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-boms-created">
                  {stats?.bomsCreated || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <FileText className="text-secondary w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">+8%</span>
              <span className="text-muted-foreground ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Team Collaboration</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-team-collaboration">
                  {stats?.teamCollaboration || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="text-green-600 w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">+15%</span>
              <span className="text-muted-foreground ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Success Rate</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-success-rate">
                  {stats?.successRate || "0%"}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Trophy className="text-yellow-600 w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">+3%</span>
              <span className="text-muted-foreground ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full justify-between bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-create-solution"
            >
              <div className="flex items-center">
                <Plus className="w-4 h-4 mr-3" />
                <span>Create New Solution</span>
              </div>
              <i className="fas fa-arrow-right"></i>
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-between"
              data-testid="button-add-bom"
            >
              <div className="flex items-center">
                <FileText className="w-4 h-4 mr-3" />
                <span>Add New BOM</span>
              </div>
              <i className="fas fa-arrow-right"></i>
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-between"
              data-testid="button-browse-templates"
            >
              <div className="flex items-center">
                <Copy className="w-4 h-4 mr-3" />
                <span>Browse Templates</span>
              </div>
              <i className="fas fa-arrow-right"></i>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4" data-testid="recent-activities">
            {stats?.recentActivities?.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  {activity.icon === 'lightbulb' && <Lightbulb className="text-primary w-4 h-4" />}
                  {activity.icon === 'list' && <FileText className="text-secondary w-4 h-4" />}
                  {activity.icon === 'users' && <Users className="text-green-600 w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            )) || (
              <div className="text-center py-4">
                <p className="text-muted-foreground">No recent activities</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
