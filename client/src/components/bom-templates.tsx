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
  product?: string;
  items: BomTemplateItem[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

const predefinedTemplates: BomTemplate[] = [
  {
    id: "template-dwp-1",
    name: "TDx Solution BOM",
    description: "Technical Documentation and Knowledge Management platform with advanced collaboration features",
    category: "Digital Workplace(DWP)",
    product: "TDx",
    tags: ["tdx", "documentation", "knowledge-management"],
    items: [
      // Software Licenses
      { category: "Software", item: "Confluence Data Center", description: "Enterprise wiki and documentation platform", quantity: 500, unit: "user licenses", unitCost: 12, totalCost: 6000, vendor: "Atlassian", notes: "Annual subscription" },
      { category: "Software", item: "SharePoint Premium", description: "Advanced document management and search", quantity: 500, unit: "user licenses", unitCost: 15, totalCost: 7500, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "Adobe Creative Cloud", description: "Content creation and design tools", quantity: 50, unit: "user licenses", unitCost: 53, totalCost: 2650, vendor: "Adobe", notes: "Monthly recurring" },
      
      // Infrastructure
      { category: "Infrastructure", item: "Content Management Servers", description: "High-performance content storage and processing", quantity: 3, unit: "servers", unitCost: 15000, totalCost: 45000, vendor: "Dell" },
      { category: "Infrastructure", item: "Search Infrastructure", description: "Enterprise search and indexing platform", quantity: 2, unit: "appliances", unitCost: 25000, totalCost: 50000, vendor: "Elasticsearch" },
      
      // Services
      { category: "Services", item: "TDx Implementation", description: "Custom platform implementation and integration", quantity: 8, unit: "months", unitCost: 22000, totalCost: 176000, vendor: "Hexaware" },
      { category: "Services", item: "Content Migration", description: "Legacy documentation migration services", quantity: 1, unit: "project", unitCost: 45000, totalCost: 45000, vendor: "Hexaware" },
      { category: "Services", item: "User Training", description: "Platform training and adoption program", quantity: 1, unit: "package", unitCost: 25000, totalCost: 25000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "template-dwp-2",
    name: "AugVue Solution BOM", 
    description: "Augmented reality visualization platform for workplace productivity and training",
    category: "Digital Workplace(DWP)",
    product: "AugVue",
    tags: ["augvue", "augmented-reality", "visualization", "training"],
    items: [
      // AR Hardware
      { category: "Hardware", item: "HoloLens 2 Devices", description: "Mixed reality headsets for AR applications", quantity: 100, unit: "devices", unitCost: 3500, totalCost: 350000, vendor: "Microsoft" },
      { category: "Hardware", item: "AR Workstations", description: "High-performance workstations for AR development", quantity: 10, unit: "workstations", unitCost: 4500, totalCost: 45000, vendor: "Dell/HP" },
      
      // Software Platform
      { category: "Software", item: "Unity Pro Licenses", description: "AR application development platform", quantity: 20, unit: "licenses", unitCost: 2040, totalCost: 40800, vendor: "Unity", notes: "Annual subscription" },
      { category: "Software", item: "Vuforia Engine", description: "AR SDK and computer vision platform", quantity: 1, unit: "enterprise license", unitCost: 25000, totalCost: 25000, vendor: "PTC", notes: "Annual subscription" },
      { category: "Software", item: "Azure Mixed Reality", description: "Cloud-based mixed reality services", quantity: 100, unit: "users", unitCost: 15, totalCost: 1500, vendor: "Microsoft", notes: "Monthly recurring" },
      
      // Professional Services
      { category: "Services", item: "AugVue Platform Development", description: "Custom AR platform development and deployment", quantity: 12, unit: "months", unitCost: 35000, totalCost: 420000, vendor: "Hexaware" },
      { category: "Services", item: "AR Content Creation", description: "3D modeling and AR experience development", quantity: 6, unit: "months", unitCost: 28000, totalCost: 168000, vendor: "Hexaware" },
      { category: "Services", item: "Training & Support", description: "AR platform training and technical support", quantity: 1, unit: "package", unitCost: 35000, totalCost: 35000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "template-dwp-3",
    name: "TPM Solution BOM",
    description: "Technology Portfolio Management platform for IT asset and project portfolio optimization",
    category: "Digital Workplace(DWP)",
    product: "TPM",
    tags: ["tpm", "portfolio-management", "asset-management"],
    items: [
      // Core Platform
      { category: "Software", item: "ServiceNow IT Portfolio Management", description: "Enterprise portfolio and asset management", quantity: 200, unit: "user licenses", unitCost: 175, totalCost: 35000, vendor: "ServiceNow", notes: "Annual subscription" },
      { category: "Software", item: "Microsoft Project Online", description: "Project management and collaboration", quantity: 100, unit: "user licenses", unitCost: 55, totalCost: 5500, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "Power BI Premium", description: "Advanced analytics and reporting", quantity: 50, unit: "user licenses", unitCost: 20, totalCost: 1000, vendor: "Microsoft", notes: "Monthly recurring" },
      
      // Integration & Analytics
      { category: "Software", item: "Azure Logic Apps", description: "Integration platform for data synchronization", quantity: 1, unit: "subscription", unitCost: 500, totalCost: 500, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "Tableau Desktop", description: "Data visualization and business intelligence", quantity: 25, unit: "licenses", unitCost: 70, totalCost: 1750, vendor: "Salesforce", notes: "Monthly recurring" },
      
      // Infrastructure
      { category: "Infrastructure", item: "Database Servers", description: "High-availability database infrastructure", quantity: 2, unit: "servers", unitCost: 18000, totalCost: 36000, vendor: "Dell" },
      
      // Services  
      { category: "Services", item: "TPM Implementation", description: "Portfolio management platform implementation", quantity: 10, unit: "months", unitCost: 30000, totalCost: 300000, vendor: "Hexaware" },
      { category: "Services", item: "Data Migration & Integration", description: "Legacy system data migration and integration", quantity: 1, unit: "project", unitCost: 65000, totalCost: 65000, vendor: "Hexaware" },
      { category: "Services", item: "Training & Change Management", description: "User training and process optimization", quantity: 1, unit: "package", unitCost: 40000, totalCost: 40000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "template-dwp-4",
    name: "Smart Devices Solution BOM",
    description: "IoT and smart device management platform for workplace automation and monitoring",
    category: "Digital Workplace(DWP)",
    product: "Smart Devices",
    tags: ["smart-devices", "iot", "automation", "monitoring"],
    items: [
      // IoT Platform
      { category: "Software", item: "Azure IoT Central", description: "Managed IoT application platform", quantity: 1000, unit: "devices", unitCost: 8, totalCost: 8000, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "Power Platform", description: "Low-code development for IoT applications", quantity: 50, unit: "user licenses", unitCost: 40, totalCost: 2000, vendor: "Microsoft", notes: "Monthly recurring" },
      
      // Hardware & Devices
      { category: "Hardware", item: "Smart Sensors", description: "Environmental and occupancy sensors", quantity: 500, unit: "sensors", unitCost: 120, totalCost: 60000, vendor: "Honeywell" },
      { category: "Hardware", item: "IoT Gateways", description: "Edge computing and connectivity gateways", quantity: 20, unit: "gateways", unitCost: 800, totalCost: 16000, vendor: "Dell Edge" },
      { category: "Hardware", item: "Smart Displays", description: "Interactive workplace displays and kiosks", quantity: 100, unit: "displays", unitCost: 1200, totalCost: 120000, vendor: "Microsoft Surface Hub" },
      
      // Connectivity & Infrastructure
      { category: "Infrastructure", item: "Wireless Infrastructure Upgrade", description: "Enhanced WiFi and cellular connectivity", quantity: 1, unit: "project", unitCost: 75000, totalCost: 75000, vendor: "Cisco" },
      { category: "Infrastructure", item: "Edge Computing Nodes", description: "Local processing and data aggregation", quantity: 10, unit: "nodes", unitCost: 5000, totalCost: 50000, vendor: "Dell" },
      
      // Services
      { category: "Services", item: "Smart Devices Platform Implementation", description: "IoT platform setup and device integration", quantity: 8, unit: "months", unitCost: 25000, totalCost: 200000, vendor: "Hexaware" },
      { category: "Services", item: "Device Management & Support", description: "Ongoing device management and maintenance", quantity: 12, unit: "months", unitCost: 15000, totalCost: 180000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "template-dwp-5",
    name: "Endpoint Management Solution BOM",
    description: "Comprehensive endpoint management and security platform for all workplace devices",
    category: "Digital Workplace(DWP)",
    tags: ["endpoint-management", "device-security", "mdm"],
    items: [
      // Core Platform
      { category: "Software", item: "Microsoft Intune", description: "Mobile device and application management", quantity: 2000, unit: "device licenses", unitCost: 6, totalCost: 12000, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "Microsoft Defender for Endpoint", description: "Advanced threat protection for devices", quantity: 2000, unit: "device licenses", unitCost: 3, totalCost: 6000, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "Azure Active Directory Premium", description: "Identity and access management", quantity: 2000, unit: "user licenses", unitCost: 6, totalCost: 12000, vendor: "Microsoft", notes: "Monthly recurring" },
      
      // Security & Compliance
      { category: "Software", item: "Microsoft Purview", description: "Data governance and compliance", quantity: 2000, unit: "user licenses", unitCost: 12, totalCost: 24000, vendor: "Microsoft", notes: "Monthly recurring" },
      { category: "Software", item: "Windows Autopilot", description: "Zero-touch device deployment", quantity: 2000, unit: "devices", unitCost: 2, totalCost: 4000, vendor: "Microsoft", notes: "One-time setup" },
      
      // Infrastructure
      { category: "Infrastructure", item: "Certificate Authority Infrastructure", description: "PKI for device certificates and encryption", quantity: 2, unit: "servers", unitCost: 15000, totalCost: 30000, vendor: "Microsoft/Dell" },
      { category: "Infrastructure", item: "Content Distribution Network", description: "Software deployment and update distribution", quantity: 5, unit: "nodes", unitCost: 8000, totalCost: 40000, vendor: "Microsoft SCCM" },
      
      // Services
      { category: "Services", item: "Endpoint Management Implementation", description: "Platform deployment and configuration", quantity: 6, unit: "months", unitCost: 30000, totalCost: 180000, vendor: "Hexaware" },
      { category: "Services", item: "Security Policy Development", description: "Endpoint security policies and compliance", quantity: 1, unit: "project", unitCost: 45000, totalCost: 45000, vendor: "Hexaware" },
      { category: "Services", item: "Migration & Training", description: "Device migration and user training", quantity: 1, unit: "package", unitCost: 55000, totalCost: 55000, vendor: "Hexaware" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "template-dito-1", 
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
    id: "template-hcs-1", 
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
  const [templateTeam, setTemplateTeam] = useState("all");
  const [templateProduct, setTemplateProduct] = useState("all");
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

  const filteredTemplates = predefinedTemplates.filter(template => {
    const teamMatch = templateTeam === "all" || template.category === templateTeam;
    const productMatch = templateProduct === "all" || template.product === templateProduct;
    return teamMatch && productMatch;
  });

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

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-4">
              <Label htmlFor="team-filter">Filter by Team:</Label>
              <Select value={templateTeam} onValueChange={setTemplateTeam}>
                <SelectTrigger className="w-48" data-testid="select-template-team">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Teams</SelectItem>
                  <SelectItem value="Digital Workplace(DWP)">Digital Workplace (DWP)</SelectItem>
                  <SelectItem value="Digital ITO(DITO)">Digital ITO (DITO)</SelectItem>
                  <SelectItem value="Hybrid Cloud Solutions">Hybrid Cloud Solutions</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-4">
              <Label htmlFor="product-filter">Filter by Product:</Label>
              <Select value={templateProduct} onValueChange={setTemplateProduct}>
                <SelectTrigger className="w-48" data-testid="select-template-product">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Products</SelectItem>
                  <SelectItem value="TDx">TDx</SelectItem>
                  <SelectItem value="AugVue">AugVue</SelectItem>
                  <SelectItem value="TPM">TPM</SelectItem>
                  <SelectItem value="Smart Devices">Smart Devices</SelectItem>
                </SelectContent>
              </Select>
            </div>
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