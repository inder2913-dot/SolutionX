import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { 
  FileText, 
  Plus, 
  Download, 
  Copy, 
  Settings, 
  Database,
  Cloud,
  Server,
  Shield,
  Zap
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface BomTemplateItem {
  category: string;
  item: string;
  description: string;
  quantity: number;
  unit: string;
  unitCost: number;
  totalCost: number;
  vendor?: string;
  notes?: string;
}

interface BomTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  items: BomTemplateItem[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

const predefinedTemplates: BomTemplate[] = [
  {
    id: "template-1",
    name: "Data Warehouse Platform (DWP) Commercial",
    description: "Comprehensive BOM for enterprise data warehouse implementation including infrastructure, software licenses, and services",
    category: "Data & Analytics",
    tags: ["data-warehouse", "commercial", "enterprise"],
    items: [
      // Infrastructure
      { category: "Infrastructure", item: "Database Server (Primary)", description: "High-performance database server with 64GB RAM, 16 cores", quantity: 2, unit: "units", unitCost: 15000, totalCost: 30000, vendor: "Dell/HP", notes: "Production and backup" },
      { category: "Infrastructure", item: "Application Server", description: "Application server for ETL and reporting services", quantity: 3, unit: "units", unitCost: 8000, totalCost: 24000, vendor: "Dell/HP" },
      { category: "Infrastructure", item: "Storage Array", description: "Enterprise SAN storage 50TB", quantity: 1, unit: "units", unitCost: 45000, totalCost: 45000, vendor: "NetApp/EMC" },
      { category: "Infrastructure", item: "Network Equipment", description: "Switches, routers, firewalls", quantity: 1, unit: "set", unitCost: 12000, totalCost: 12000, vendor: "Cisco" },
      
      // Software Licenses
      { category: "Software", item: "Database License (Enterprise)", description: "Oracle/SQL Server Enterprise Edition", quantity: 2, unit: "CPU licenses", unitCost: 47500, totalCost: 95000, vendor: "Oracle/Microsoft" },
      { category: "Software", item: "ETL Tool License", description: "Enterprise ETL/ELT tool", quantity: 5, unit: "user licenses", unitCost: 8000, totalCost: 40000, vendor: "Informatica/Talend" },
      { category: "Software", item: "BI/Reporting Tool", description: "Business Intelligence platform", quantity: 50, unit: "user licenses", unitCost: 1200, totalCost: 60000, vendor: "Tableau/PowerBI" },
      { category: "Software", item: "Data Quality Tool", description: "Data profiling and quality management", quantity: 10, unit: "user licenses", unitCost: 3000, totalCost: 30000, vendor: "Informatica/Talend" },
      
      // Cloud Services (if hybrid)
      { category: "Cloud", item: "Cloud Storage", description: "Object storage for data lake", quantity: 100, unit: "TB/month", unitCost: 25, totalCost: 2500, vendor: "AWS/Azure", notes: "Monthly recurring" },
      { category: "Cloud", item: "Compute Instances", description: "Elastic compute for peak workloads", quantity: 10, unit: "instances", unitCost: 150, totalCost: 1500, vendor: "AWS/Azure", notes: "Monthly recurring" },
      
      // Professional Services
      { category: "Services", item: "Solution Architecture", description: "Senior architect for 6 months", quantity: 6, unit: "months", unitCost: 15000, totalCost: 90000, vendor: "Hexaware" },
      { category: "Services", item: "Development Team", description: "Development team (5 resources)", quantity: 12, unit: "months", unitCost: 25000, totalCost: 300000, vendor: "Hexaware" },
      { category: "Services", item: "Data Migration", description: "Legacy data migration services", quantity: 1, unit: "project", unitCost: 75000, totalCost: 75000, vendor: "Hexaware" },
      { category: "Services", item: "Testing & QA", description: "Comprehensive testing services", quantity: 3, unit: "months", unitCost: 12000, totalCost: 36000, vendor: "Hexaware" },
      { category: "Services", item: "Training & Support", description: "User training and 1-year support", quantity: 1, unit: "package", unitCost: 25000, totalCost: 25000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "template-2", 
    name: "Cloud Migration Infrastructure",
    description: "Complete infrastructure BOM for enterprise cloud migration project",
    category: "Cloud Solutions",
    tags: ["cloud", "migration", "infrastructure"],
    items: [
      { category: "Cloud Infrastructure", item: "Virtual Machines", description: "Production VMs (8 vCPUs, 32GB RAM)", quantity: 10, unit: "instances", unitCost: 400, totalCost: 4000, vendor: "AWS/Azure", notes: "Monthly recurring" },
      { category: "Cloud Infrastructure", item: "Load Balancers", description: "Application load balancers", quantity: 3, unit: "units", unitCost: 200, totalCost: 600, vendor: "AWS/Azure", notes: "Monthly recurring" },
      { category: "Cloud Infrastructure", item: "Database Service", description: "Managed database service", quantity: 2, unit: "instances", unitCost: 800, totalCost: 1600, vendor: "AWS/Azure", notes: "Monthly recurring" },
      { category: "Services", item: "Migration Consultancy", description: "Cloud migration specialists", quantity: 6, unit: "months", unitCost: 20000, totalCost: 120000, vendor: "Hexaware" },
      { category: "Services", item: "Security Assessment", description: "Cloud security review and setup", quantity: 1, unit: "project", unitCost: 35000, totalCost: 35000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export default function BOMTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState<BomTemplate | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [templateCategory, setTemplateCategory] = useState("all");
  const { toast } = useToast();

  const { data: projects = [] } = useQuery({
    queryKey: ["/api/projects"],
  });

  const createBomFromTemplate = useMutation({
    mutationFn: async (data: { templateId: string; projectId: string; bomName: string }) => {
      const template = predefinedTemplates.find(t => t.id === data.templateId);
      if (!template) throw new Error("Template not found");
      
      const bomData = {
        name: data.bomName,
        description: `Generated from ${template.name} template`,
        projectId: data.projectId,
        ownerId: "user-1", // Current user
        status: "draft",
        version: "1.0",
        items: template.items,
        totalItems: template.items.length,
      };
      
      return apiRequest("POST", "/api/boms", bomData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/boms"] });
      toast({
        title: "Success",
        description: "BOM created successfully from template",
      });
      setShowCreateDialog(false);
      setProjectName("");
      setSelectedTemplate(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create BOM from template",
        variant: "destructive",
      });
    },
  });

  const filteredTemplates = predefinedTemplates.filter(template => 
    templateCategory === "all" || template.category === templateCategory
  );

  const handleExportTemplate = async (template: BomTemplate, format: string) => {
    // Create export data
    const exportData = template.items.map(item => ({
      Category: item.category,
      Item: item.item,
      Description: item.description,
      Quantity: item.quantity,
      Unit: item.unit,
      "Unit Cost": item.unitCost,
      "Total Cost": item.totalCost,
      Vendor: item.vendor || "",
      Notes: item.notes || "",
    }));

    const fileName = `${template.name.replace(/\\s+/g, "_")}_BOM`;

    if (format === "csv") {
      const csv = [
        Object.keys(exportData[0]).join(","),
        ...exportData.map(row => Object.values(row).join(","))
      ].join("\\n");
      
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } else if (format === "json") {
      const json = JSON.stringify({ 
        template: template.name, 
        description: template.description,
        category: template.category,
        totalCost: getTotalCost(template),
        items: exportData 
      }, null, 2);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } else if (format === "xlsx") {
      const XLSX = await import("xlsx");
      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "BOM");
      XLSX.writeFile(wb, `${fileName}.xlsx`);
    } else if (format === "pdf") {
      const { jsPDF } = await import("jspdf");
      const autoTable = await import("jspdf-autotable");
      
      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.text(template.name, 20, 20);
      doc.setFontSize(12);
      doc.text(`Total Cost: $${getTotalCost(template).toLocaleString()}`, 20, 30);
      doc.text(`Items: ${template.items.length}`, 20, 40);
      
      const tableData = exportData.map(item => [
        item.Category,
        item.Item,
        item.Description,
        item.Quantity,
        item.Unit,
        `$${item["Unit Cost"]}`,
        `$${item["Total Cost"]}`,
        item.Vendor,
      ]);
      
      (doc as any).autoTable({
        head: [["Category", "Item", "Description", "Qty", "Unit", "Unit Cost", "Total Cost", "Vendor"]],
        body: tableData,
        startY: 50,
        styles: { fontSize: 8 },
        columnStyles: {
          2: { cellWidth: 40 },
          7: { cellWidth: 25 }
        }
      });
      
      doc.save(`${fileName}.pdf`);
    }

    toast({
      title: "Export Complete",
      description: `Template exported as ${format.toUpperCase()}`,
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Data & Analytics": return Database;
      case "Cloud Solutions": return Cloud;
      case "Infrastructure": return Server;
      case "Security": return Shield;
      default: return FileText;
    }
  };

  const getTotalCost = (template: BomTemplate) => {
    return template.items.reduce((sum, item) => sum + item.totalCost, 0);
  };

  return (
    <div className="space-y-6" data-testid="bom-templates-main">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">BOM Templates</h2>
          <p className="text-muted-foreground mt-1">Pre-built BOM templates for common project types</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Button data-testid="button-create-template">
            <Plus className="w-4 h-4 mr-2" />
            Create Template
          </Button>
        </div>
      </div>

      {/* Category Filter */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <Label htmlFor="category-filter">Filter by Category:</Label>
            <Select value={templateCategory} onValueChange={setTemplateCategory}>
              <SelectTrigger className="w-48" data-testid="select-template-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Data & Analytics">Data & Analytics</SelectItem>
                <SelectItem value="Cloud Solutions">Cloud Solutions</SelectItem>
                <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                <SelectItem value="Security">Security</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="templates-grid">
        {filteredTemplates.map((template) => {
          const Icon = getCategoryIcon(template.category);
          const totalCost = getTotalCost(template);
          
          return (
            <Card key={template.id} className="hover-lift cursor-pointer" data-testid={`template-${template.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">{template.category}</Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">{template.description}</p>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Items:</span>
                    <span className="font-medium">{template.items.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estimated Cost:</span>
                    <span className="font-medium">${totalCost.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mt-4">
                  {template.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex space-x-2 mt-6">
                  <Dialog open={showCreateDialog && selectedTemplate?.id === template.id} onOpenChange={setShowCreateDialog}>
                    <DialogTrigger asChild>
                      <Button 
                        className="flex-1"
                        onClick={() => setSelectedTemplate(template)}
                        data-testid={`button-use-template-${template.id}`}
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Use Template
                      </Button>
                    </DialogTrigger>
                    <DialogContent data-testid="dialog-create-bom">
                      <DialogHeader>
                        <DialogTitle>Create BOM from Template</DialogTitle>
                        <DialogDescription>
                          Generate a new BOM using the "{selectedTemplate?.name}" template
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="project-select">Select Project</Label>
                          <Select value={projectName} onValueChange={setProjectName}>
                            <SelectTrigger data-testid="select-project">
                              <SelectValue placeholder="Choose a project" />
                            </SelectTrigger>
                            <SelectContent>
                              {projects.map((project: any) => (
                                <SelectItem key={project.id} value={project.id}>
                                  {project.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                          Cancel
                        </Button>
                        <Button 
                          onClick={() => {
                            if (selectedTemplate && projectName) {
                              createBomFromTemplate.mutate({
                                templateId: selectedTemplate.id,
                                projectId: projectName,
                                bomName: `${selectedTemplate.name} - BOM`,
                              });
                            }
                          }}
                          disabled={!projectName || createBomFromTemplate.isPending}
                          data-testid="button-create-bom"
                        >
                          {createBomFromTemplate.isPending ? "Creating..." : "Create BOM"}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleExportTemplate(template, "csv")}
                    data-testid={`button-export-csv-${template.id}`}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    CSV
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleExportTemplate(template, "xlsx")}
                    data-testid={`button-export-xlsx-${template.id}`}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Excel
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleExportTemplate(template, "pdf")}
                    data-testid={`button-export-pdf-${template.id}`}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}