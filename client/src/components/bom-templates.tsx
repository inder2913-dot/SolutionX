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
    name: "Digital Workplace Platform (DWP) Commercial",
    description: "Comprehensive BOM for digital workplace transformation including collaboration tools, productivity software, and infrastructure",
    category: "Digital Workplace(DWP)",
    tags: ["digital-workplace", "collaboration", "productivity"],
    items: [
      // Collaboration Tools
      { category: "Software", item: "Microsoft 365 E5 Licenses", description: "Enterprise productivity suite with advanced features", quantity: 1000, unit: "user licenses", unitCost: 57, totalCost: 57000, vendor: "Microsoft", notes: "Annual subscription" },
      { category: "Software", item: "Teams Phone System", description: "Cloud-based telephony integration", quantity: 500, unit: "user licenses", unitCost: 8, totalCost: 4000, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "SharePoint Online (Premium)", description: "Advanced document management and collaboration", quantity: 1000, unit: "user licenses", unitCost: 10, totalCost: 10000, vendor: "Microsoft", notes: "Monthly recurring" },
      
      // Hardware & Infrastructure
      { category: "Infrastructure", item: "Surface Pro Devices", description: "Modern workplace devices for hybrid work", quantity: 800, unit: "devices", unitCost: 1200, totalCost: 960000, vendor: "Microsoft" },
      { category: "Infrastructure", item: "Docking Stations", description: "Universal docking stations for hot-desking", quantity: 300, unit: "units", unitCost: 180, totalCost: 54000, vendor: "Dell/Lenovo" },
      { category: "Infrastructure", item: "Conference Room Equipment", description: "Teams Rooms certified hardware", quantity: 50, unit: "rooms", unitCost: 3500, totalCost: 175000, vendor: "Microsoft/Logitech" },
      { category: "Infrastructure", item: "Network Upgrade", description: "WiFi 6 and network infrastructure", quantity: 1, unit: "project", unitCost: 150000, totalCost: 150000, vendor: "Cisco/Aruba" },
      
      // Security & Management
      { category: "Software", item: "Microsoft Defender for Business", description: "Advanced threat protection", quantity: 1000, unit: "user licenses", unitCost: 3, totalCost: 3000, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "Intune Device Management", description: "Mobile device and application management", quantity: 1000, unit: "device licenses", unitCost: 6, totalCost: 6000, vendor: "Microsoft", notes: "Monthly recurring" },
      
      // Professional Services
      { category: "Services", item: "Digital Workplace Consultancy", description: "Change management and adoption services", quantity: 6, unit: "months", unitCost: 25000, totalCost: 150000, vendor: "Hexaware" },
      { category: "Services", item: "Migration Services", description: "Legacy system migration and data transfer", quantity: 1, unit: "project", unitCost: 85000, totalCost: 85000, vendor: "Hexaware" },
      { category: "Services", item: "User Training & Adoption", description: "Comprehensive user training program", quantity: 1, unit: "package", unitCost: 45000, totalCost: 45000, vendor: "Hexaware" },
      { category: "Services", item: "Ongoing Support (Year 1)", description: "24/7 support and maintenance", quantity: 12, unit: "months", unitCost: 12000, totalCost: 144000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "template-2", 
    name: "Digital ITO Modernization Platform",
    description: "Complete BOM for Digital IT Operations transformation including automation, monitoring, and service management",
    category: "Digital ITO(DITO)",
    tags: ["automation", "monitoring", "itsm", "digital-ops"],
    items: [
      // Automation & Orchestration
      { category: "Software", item: "ServiceNow ITSM Platform", description: "Enterprise IT service management platform", quantity: 500, unit: "user licenses", unitCost: 150, totalCost: 75000, vendor: "ServiceNow", notes: "Annual subscription" },
      { category: "Software", item: "Ansible Automation Platform", description: "Infrastructure automation and orchestration", quantity: 50, unit: "managed nodes", unitCost: 112, totalCost: 5600, vendor: "Red Hat", notes: "Annual subscription" },
      { category: "Software", item: "Jenkins Enterprise", description: "CI/CD pipeline automation", quantity: 10, unit: "user licenses", unitCost: 2000, totalCost: 20000, vendor: "CloudBees" },
      
      // Monitoring & Observability
      { category: "Software", item: "Dynatrace Full-Stack Monitoring", description: "Application performance monitoring", quantity: 100, unit: "host units", unitCost: 180, totalCost: 18000, vendor: "Dynatrace", notes: "Annual subscription" },
      { category: "Software", item: "Splunk Enterprise Security", description: "Security information and event management", quantity: 50, unit: "GB/day", unitCost: 200, totalCost: 10000, vendor: "Splunk", notes: "Monthly recurring" },
      { category: "Software", item: "Grafana Enterprise", description: "Metrics visualization and alerting", quantity: 25, unit: "user licenses", unitCost: 150, totalCost: 3750, vendor: "Grafana Labs", notes: "Annual subscription" },
      
      // Infrastructure
      { category: "Infrastructure", item: "Automation Servers", description: "High-performance servers for automation tools", quantity: 5, unit: "servers", unitCost: 12000, totalCost: 60000, vendor: "Dell/HP" },
      { category: "Infrastructure", item: "Monitoring Infrastructure", description: "Dedicated monitoring cluster", quantity: 3, unit: "servers", unitCost: 15000, totalCost: 45000, vendor: "Dell/HP" },
      
      // Professional Services
      { category: "Services", item: "DITO Architecture & Design", description: "Digital operations architecture design", quantity: 4, unit: "months", unitCost: 30000, totalCost: 120000, vendor: "Hexaware" },
      { category: "Services", item: "Automation Development", description: "Custom automation script development", quantity: 8, unit: "months", unitCost: 20000, totalCost: 160000, vendor: "Hexaware" },
      { category: "Services", item: "Process Re-engineering", description: "IT process optimization and standardization", quantity: 6, unit: "months", unitCost: 18000, totalCost: 108000, vendor: "Hexaware" },
      { category: "Services", item: "Training & Knowledge Transfer", description: "Team training on new digital tools", quantity: 1, unit: "package", unitCost: 35000, totalCost: 35000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "template-3", 
    name: "Hybrid Cloud Infrastructure Platform",
    description: "Enterprise hybrid cloud solution with on-premises and cloud integration, security, and management tools",
    category: "Hybrid Cloud Solutions",
    tags: ["hybrid-cloud", "multi-cloud", "integration", "security"],
    items: [
      // Cloud Infrastructure
      { category: "Cloud Infrastructure", item: "Azure Arc-enabled Servers", description: "Hybrid server management", quantity: 50, unit: "servers", unitCost: 12, totalCost: 600, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Cloud Infrastructure", item: "AWS Outposts Rack", description: "On-premises AWS infrastructure", quantity: 2, unit: "racks", unitCost: 35000, totalCost: 70000, vendor: "AWS", notes: "3-year commitment" },
      { category: "Cloud Infrastructure", item: "Azure Stack HCI", description: "Hyperconverged infrastructure solution", quantity: 4, unit: "nodes", unitCost: 25000, totalCost: 100000, vendor: "Microsoft" },
      
      // Networking & Connectivity
      { category: "Infrastructure", item: "SD-WAN Solution", description: "Software-defined networking for hybrid connectivity", quantity: 10, unit: "sites", unitCost: 8000, totalCost: 80000, vendor: "Cisco/VMware" },
      { category: "Infrastructure", item: "Direct Connect/ExpressRoute", description: "Dedicated cloud connectivity", quantity: 2, unit: "connections", unitCost: 5000, totalCost: 10000, vendor: "AWS/Azure", notes: "Monthly recurring" },
      
      // Management & Security
      { category: "Software", item: "VMware vRealize Suite", description: "Hybrid cloud management platform", quantity: 100, unit: "VM licenses", unitCost: 120, totalCost: 12000, vendor: "VMware", notes: "Annual subscription" },
      { category: "Software", item: "HashiCorp Vault Enterprise", description: "Secrets management across hybrid environments", quantity: 1, unit: "cluster", unitCost: 30000, totalCost: 30000, vendor: "HashiCorp", notes: "Annual subscription" },
      { category: "Software", item: "Prisma Cloud Enterprise", description: "Cloud security posture management", quantity: 200, unit: "workloads", unitCost: 50, totalCost: 10000, vendor: "Palo Alto", notes: "Annual subscription" },
      
      // Storage & Data
      { category: "Infrastructure", item: "NetApp Cloud Volumes", description: "Hybrid cloud storage solution", quantity: 100, unit: "TB", unitCost: 150, totalCost: 15000, vendor: "NetApp", notes: "Monthly recurring" },
      { category: "Software", item: "Azure Site Recovery", description: "Disaster recovery as a service", quantity: 50, unit: "protected instances", unitCost: 25, totalCost: 1250, vendor: "Microsoft", notes: "Monthly recurring" },
      
      // Professional Services
      { category: "Services", item: "Hybrid Cloud Architecture", description: "Multi-cloud strategy and architecture design", quantity: 6, unit: "months", unitCost: 35000, totalCost: 210000, vendor: "Hexaware" },
      { category: "Services", item: "Cloud Integration Services", description: "Hybrid workload migration and integration", quantity: 9, unit: "months", unitCost: 28000, totalCost: 252000, vendor: "Hexaware" },
      { category: "Services", item: "Security Implementation", description: "Hybrid cloud security framework setup", quantity: 4, unit: "months", unitCost: 25000, totalCost: 100000, vendor: "Hexaware" },
      { category: "Services", item: "Managed Services (Year 1)", description: "24/7 hybrid cloud operations support", quantity: 12, unit: "months", unitCost: 15000, totalCost: 180000, vendor: "Hexaware" },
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
      case "Digital Workplace(DWP)": return Settings;
      case "Digital ITO(DITO)": return Zap;
      case "Hybrid Cloud Solutions": return Cloud;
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
                <SelectItem value="Digital Workplace(DWP)">Digital Workplace (DWP)</SelectItem>
                <SelectItem value="Digital ITO(DITO)">Digital ITO (DITO)</SelectItem>
                <SelectItem value="Hybrid Cloud Solutions">Hybrid Cloud Solutions</SelectItem>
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