import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { 
  Plus, 
  Download, 
  Search, 
  Eye, 
  Edit, 
  Trash2,
  FileText,
  Copy
} from "lucide-react";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";

interface BomItem {
  id: string;
  name: string;
  description: string;
  projectId: string;
  projectName: string;
  ownerId: string;
  ownerName: string;
  status: string;
  version: string;
  totalItems: number;
  updatedAt: string;
}

export default function BOMsManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");
  const [ownerFilter, setOwnerFilter] = useState("all");
  const { toast } = useToast();

  const { data: boms = [], isLoading } = useQuery<BomItem[]>({
    queryKey: ["/api/boms"],
  });

  const deleteBomMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/boms/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/boms"] });
      toast({
        title: "Success",
        description: "BOM deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete BOM",
        variant: "destructive",
      });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 hover:bg-green-200";
      case "in_review":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      case "draft":
        return "bg-gray-100 text-gray-800 hover:bg-gray-200";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  const formatStatus = (status: string) => {
    switch (status) {
      case "in_review":
        return "In Review";
      case "approved":
        return "Approved";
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

  const filteredBoms = boms.filter(bom => {
    const matchesSearch = bom.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bom.projectName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || bom.status === statusFilter;
    const matchesProject = projectFilter === "all" || bom.projectName === projectFilter;
    const matchesOwner = ownerFilter === "all" || bom.ownerName === ownerFilter;
    
    return matchesSearch && matchesStatus && matchesProject && matchesOwner;
  });

  if (isLoading) {
    return (
      <div className="space-y-6" data-testid="boms-loading">
        <div className="h-8 bg-muted rounded animate-pulse"></div>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-muted rounded animate-pulse"></div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="boms-main">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Bill of Materials (BOMs)</h2>
          <p className="text-muted-foreground mt-1">Manage and track all project BOMs</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Button variant="outline" onClick={() => {
            const event = new CustomEvent('navigate-to-tab', { detail: 'templates' });
            window.dispatchEvent(event);
          }} data-testid="button-start-from-template">
            <Copy className="w-4 h-4 mr-2" />
            Start from Template
          </Button>
          <Button data-testid="button-create-bom">
            <Plus className="w-4 h-4 mr-2" />
            Create New BOM
          </Button>
          <Button variant="outline" data-testid="button-export-boms">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Search BOMs</label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search by name, project..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-boms"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger data-testid="select-status-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="in_review">In Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Project</label>
              <Select value={projectFilter} onValueChange={setProjectFilter}>
                <SelectTrigger data-testid="select-project-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Projects</SelectItem>
                  {Array.from(new Set(boms.map(bom => bom.projectName))).map(project => (
                    <SelectItem key={project} value={project}>{project}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Owner</label>
              <Select value={ownerFilter} onValueChange={setOwnerFilter}>
                <SelectTrigger data-testid="select-owner-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Owners</SelectItem>
                  {Array.from(new Set(boms.map(bom => bom.ownerName))).map(owner => (
                    <SelectItem key={owner} value={owner}>{owner}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* BOMs Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <input type="checkbox" className="rounded border-border" />
                </TableHead>
                <TableHead>BOM Name</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBoms.map((bom) => (
                <TableRow key={bom.id} className="hover:bg-muted/50" data-testid={`bom-row-${bom.id}`}>
                  <TableCell>
                    <input type="checkbox" className="rounded border-border" />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                        <FileText className="text-primary w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">{bom.name}</div>
                        <div className="text-sm text-muted-foreground">{bom.description}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-foreground">{bom.projectName}</TableCell>
                  <TableCell className="text-sm text-foreground">{bom.ownerName}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(bom.status)}>
                      {formatStatus(bom.status)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatTime(bom.updatedAt)}
                  </TableCell>
                  <TableCell className="text-sm text-foreground">{bom.totalItems} items</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        data-testid={`button-view-${bom.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        data-testid={`button-edit-${bom.id}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => deleteBomMutation.mutate(bom.id)}
                        disabled={deleteBomMutation.isPending}
                        data-testid={`button-delete-${bom.id}`}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {/* Pagination */}
        <div className="bg-muted/30 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center text-sm text-muted-foreground">
            Showing 1 to {filteredBoms.length} of {filteredBoms.length} results
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button size="sm">1</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
