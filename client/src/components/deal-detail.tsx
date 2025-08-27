import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { 
  ArrowLeft, 
  Building2, 
  Users, 
  MapPin, 
  Briefcase,
  Monitor,
  FileText,
  Lightbulb,
  FolderOpen,
  Zap,
  Package,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react";

interface DealDetailProps {
  dealId: string;
  onBack: () => void;
}

const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case 'approved':
    case 'active':
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case 'in_review':
    case 'in_progress':
      return <Clock className="w-4 h-4 text-yellow-600" />;
    case 'draft':
      return <AlertCircle className="w-4 h-4 text-blue-600" />;
    default:
      return <FileText className="w-4 h-4 text-gray-600" />;
  }
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'BOMs':
      return <Package className="w-5 h-5 text-blue-600" />;
    case 'Solution Deck':
      return <Lightbulb className="w-5 h-5 text-purple-600" />;
    case 'Project Plan':
      return <FolderOpen className="w-5 h-5 text-green-600" />;
    case 'PRESTO':
      return <Zap className="w-5 h-5 text-orange-600" />;
    default:
      return <FileText className="w-5 h-5 text-gray-600" />;
  }
};

export default function DealDetail({ dealId, onBack }: DealDetailProps) {
  const [, setLocation] = useLocation();

  const { data: deal } = useQuery({
    queryKey: ["/api/deals", dealId],
    queryFn: () => fetch(`/api/deals/${dealId}`).then(res => res.json()),
  });

  const { data: boms = [] } = useQuery({
    queryKey: ["/api/deals", dealId, "boms"],
    queryFn: () => fetch(`/api/deals/${dealId}/boms`).then(res => res.json()),
  });

  const { data: solutions = [] } = useQuery({
    queryKey: ["/api/deals", dealId, "solutions"],
    queryFn: () => fetch(`/api/deals/${dealId}/solutions`).then(res => res.json()),
  });

  if (!deal) {
    return <div>Loading...</div>;
  }

  // Group solutions by category
  const solutionDecks = solutions.filter((s: any) => s.category === 'Solution Deck');
  const projectPlans = solutions.filter((s: any) => s.category === 'Project Plan');
  const prestoSolutions = solutions.filter((s: any) => s.category === 'PRESTO');

  const deliverables = [
    {
      category: 'BOMs',
      items: boms,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      category: 'Solution Deck',
      items: solutionDecks,
      icon: Lightbulb,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      category: 'Project Plan',
      items: projectPlans,
      icon: FolderOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      category: 'PRESTO',
      items: prestoSolutions,
      icon: Zap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="space-y-6" data-testid="deal-detail-main">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" onClick={onBack} data-testid="button-back">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Deals
        </Button>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{deal.dealName}</h1>
            <p className="text-muted-foreground">{deal.clientName}</p>
          </div>
        </div>
        <Badge variant={deal.status === "active" ? "default" : "secondary"}>
          {deal.status}
        </Badge>
      </div>

      {/* Deal Information */}
      <Card>
        <CardHeader>
          <CardTitle>Deal Information</CardTitle>
          <CardDescription>Client details and project scope</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                Location
              </div>
              <p className="font-medium">{deal.clientLocation}</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Briefcase className="w-4 h-4" />
                Industry
              </div>
              <p className="font-medium">{deal.industry}</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                User Base
              </div>
              <p className="font-medium">{deal.userBase.toLocaleString()} users</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Monitor className="w-4 h-4" />
                Device Base
              </div>
              <p className="font-medium">{deal.deviceBase.toLocaleString()} devices</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building2 className="w-4 h-4" />
                Scope
              </div>
              <p className="font-medium">{deal.scope}</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                Headquarters
              </div>
              <p className="font-medium">{deal.headquarters}</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Monitor className="w-4 h-4" />
                Total Sites
              </div>
              <p className="font-medium">{deal.totalSites} sites</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                Created
              </div>
              <p className="font-medium">{new Date(deal.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          
          {(deal.dedicatedSites || deal.dispatchSites || deal.remoteSites) && (
            <div className="mt-6 pt-6 border-t">
              <h4 className="text-sm font-medium mb-3">Site Distribution</h4>
              <div className="flex gap-3">
                {deal.dedicatedSites > 0 && (
                  <Badge variant="outline">{deal.dedicatedSites} Dedicated</Badge>
                )}
                {deal.dispatchSites > 0 && (
                  <Badge variant="outline">{deal.dispatchSites} Dispatch</Badge>
                )}
                {deal.remoteSites > 0 && (
                  <Badge variant="outline">{deal.remoteSites} Remote</Badge>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Deliverables */}
      <Card>
        <CardHeader>
          <CardTitle>Associated Deliverables</CardTitle>
          <CardDescription>BOMs, solutions, and project assets for this deal</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="boms">BOMs ({boms.length})</TabsTrigger>
              <TabsTrigger value="solution-deck">Solution Deck ({solutionDecks.length})</TabsTrigger>
              <TabsTrigger value="project-plan">Project Plan ({projectPlans.length})</TabsTrigger>
              <TabsTrigger value="presto">PRESTO ({prestoSolutions.length})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {deliverables.map(({ category, items, icon: Icon, color, bgColor }) => (
                  <Card key={category} className="hover-lift">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center`}>
                            <Icon className={`w-5 h-5 ${color}`} />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">{category}</p>
                            <p className="text-2xl font-bold">{items.length}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            {deliverables.map(({ category, items }) => (
              <TabsContent key={category.toLowerCase().replace(/\s+/g, '-')} value={category.toLowerCase().replace(/\s+/g, '-')} className="mt-6">
                {items.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {items.map((item: any) => (
                      <Card 
                        key={item.id} 
                        className="hover-lift cursor-pointer" 
                        data-testid={`item-${item.id}`}
                        onClick={() => {
                          if (category === 'BOMs') {
                            setLocation(`/bom/${item.id}/deal/${dealId}`);
                          }
                        }}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                                {getCategoryIcon(category)}
                              </div>
                              <div>
                                <CardTitle className="text-base">
                                  {item.name}
                                  {item.version && (
                                    <span className="ml-2 text-sm text-muted-foreground font-normal">
                                      v{item.version}
                                    </span>
                                  )}
                                </CardTitle>
                                {item.description && (
                                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              {getStatusIcon(item.status)}
                              <Badge variant="outline" className="text-xs">
                                {item.status}
                              </Badge>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          {item.description && (
                            <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                          )}
                          
                          {item.totalItems && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Package className="w-4 h-4" />
                              <span>{item.totalItems} items</span>
                            </div>
                          )}
                          
                          {item.tags && item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {item.tags.slice(0, 3).map((tag: string) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                          
                          <p className="text-xs text-muted-foreground mt-3">
                            Updated {new Date(item.updatedAt).toLocaleDateString()}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      {getCategoryIcon(category)}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">No {category} Yet</h3>
                    <p className="text-muted-foreground">Create your first {category.toLowerCase()} for this deal.</p>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}