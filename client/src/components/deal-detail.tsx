import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Plus, Save, X } from "lucide-react";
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
  const [editingBom, setEditingBom] = useState<any>(null);
  const [showBomEditor, setShowBomEditor] = useState(false);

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
                            setEditingBom(item);
                            setShowBomEditor(true);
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
                                <CardTitle className="text-base">{item.name}</CardTitle>
                                {item.version && (
                                  <p className="text-sm text-muted-foreground">v{item.version}</p>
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

      {/* BOM Editor Modal */}
      <Dialog open={showBomEditor} onOpenChange={setShowBomEditor}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Edit BOM: {editingBom?.name}
            </DialogTitle>
          </DialogHeader>
          
          {editingBom && (
            <BomEditor 
              bom={editingBom} 
              onSave={(updatedBom) => {
                // Handle saving the updated BOM
                setShowBomEditor(false);
                setEditingBom(null);
                // Refresh the BOMs data
                window.location.reload();
              }}
              onCancel={() => {
                setShowBomEditor(false);
                setEditingBom(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// BOM Editor Component
function BomEditor({ bom, onSave, onCancel }: { 
  bom: any; 
  onSave: (bom: any) => void; 
  onCancel: () => void; 
}) {
  const [bomItems, setBomItems] = useState<any[]>(bom.items || []);
  const [bomName, setBomName] = useState(bom.name || '');
  const [bomDescription, setBomDescription] = useState(bom.description || '');
  
  // Configuration state
  const [config, setConfig] = useState({
    licenseUnitCost: 10,
    aiLicenseUnitCost: 3,
    deviceCount: 4800,
    consultingWeeks: 12,
    consultingRate: 20721.25,
    bauResources: 1,
    bauWeeklyRate: 2826.92, // 147000 / 52 weeks
    resourceBand: 'G7-G10 (Offshore)'
  });

  const addItem = () => {
    const newItem = {
      id: Date.now().toString(),
      category: '',
      item: '',
      description: '',
      quantity: 1,
      unit: '',
      unitCost: 0,
      totalCost: 0,
      vendor: '',
      notes: ''
    };
    setBomItems([...bomItems, newItem]);
  };

  const updateItem = (id: string, field: string, value: any) => {
    setBomItems(items => items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        // Auto-calculate total cost
        if (field === 'quantity' || field === 'unitCost') {
          updatedItem.totalCost = updatedItem.quantity * updatedItem.unitCost;
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const deleteItem = (id: string) => {
    setBomItems(items => items.filter(item => item.id !== id));
  };

  // Auto-populate items based on configuration
  const generateItemsFromConfig = () => {
    const generatedItems = [
      {
        id: '1',
        category: 'License Cost English',
        item: 'Per device/annum',
        description: `License (Standard) - 52 weeks`,
        quantity: config.deviceCount,
        unit: 'weeks',
        unitCost: config.licenseUnitCost,
        totalCost: config.deviceCount * config.licenseUnitCost,
        vendor: 'Device License',
        notes: 'No markup added'
      },
      {
        id: '2',
        category: 'AI Intelligence Package (Optional)',
        item: 'Per device/annum',
        description: `License (Premium) - 52 weeks`,
        quantity: config.deviceCount,
        unit: 'weeks',
        unitCost: config.aiLicenseUnitCost,
        totalCost: config.deviceCount * config.aiLicenseUnitCost,
        vendor: 'AI License',
        notes: 'No markup added'
      },
      {
        id: '3',
        category: 'Consulting, Governance and Implementation',
        item: 'Fixed / OneTime',
        description: `Consultant (Senior Band 3)`,
        quantity: 1,
        unit: 'weeks',
        unitCost: config.consultingRate,
        totalCost: config.consultingRate,
        vendor: 'Vendor',
        notes: 'Presto rates'
      },
      {
        id: '4',
        category: 'BAU',
        item: 'Resource/annum',
        description: `DW Architect (${config.resourceBand})`,
        quantity: config.bauResources,
        unit: 'weeks',
        unitCost: config.bauWeeklyRate * 52, // Annual cost
        totalCost: config.bauResources * config.bauWeeklyRate * 52,
        vendor: 'Vendor',
        notes: 'ITO - IMS - Workplace Engineering Track Specialist'
      }
    ];
    setBomItems(generatedItems);
  };

  const handleSave = () => {
    const updatedBom = {
      ...bom,
      name: bomName,
      description: bomDescription,
      items: bomItems,
      totalItems: bomItems.length
    };
    onSave(updatedBom);
  };

  return (
    <div className="space-y-6">
      {/* BOM Basic Info */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <Label htmlFor="bom-name">BOM Name</Label>
          <Input
            id="bom-name"
            value={bomName}
            onChange={(e) => setBomName(e.target.value)}
            placeholder="Enter BOM name"
          />
        </div>
        <div>
          <Label htmlFor="bom-description">Description</Label>
          <Textarea
            id="bom-description"
            value={bomDescription}
            onChange={(e) => setBomDescription(e.target.value)}
            placeholder="Enter BOM description"
            rows={2}
          />
        </div>
      </div>

      {/* Configuration Section */}
      <div className="border rounded-lg p-6 bg-muted/30">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">TDx Configuration</h3>
          <Button onClick={generateItemsFromConfig} variant="outline" size="sm">
            Apply Configuration
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="license-cost">License Unit Cost ($)</Label>
            <Input
              id="license-cost"
              type="number"
              step="0.01"
              value={config.licenseUnitCost}
              onChange={(e) => setConfig({...config, licenseUnitCost: Number(e.target.value)})}
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="ai-license-cost">AI License Unit Cost ($)</Label>
            <Input
              id="ai-license-cost"
              type="number"
              step="0.01"
              value={config.aiLicenseUnitCost}
              onChange={(e) => setConfig({...config, aiLicenseUnitCost: Number(e.target.value)})}
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="device-count">Device Count</Label>
            <Input
              id="device-count"
              type="number"
              value={config.deviceCount}
              onChange={(e) => setConfig({...config, deviceCount: Number(e.target.value)})}
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="resource-band">Resource Band</Label>
            <Select 
              value={config.resourceBand} 
              onValueChange={(value) => setConfig({...config, resourceBand: value})}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="G7-G10 (Offshore)">G7-G10 (Offshore)</SelectItem>
                <SelectItem value="G5-G6 (Offshore)">G5-G6 (Offshore)</SelectItem>
                <SelectItem value="G3-G4 (Offshore)">G3-G4 (Offshore)</SelectItem>
                <SelectItem value="Senior (Band 3)">Senior (Band 3)</SelectItem>
                <SelectItem value="Mid-Level (Band 2)">Mid-Level (Band 2)</SelectItem>
                <SelectItem value="Junior (Band 1)">Junior (Band 1)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="consulting-rate">Consulting Rate ($)</Label>
            <Input
              id="consulting-rate"
              type="number"
              step="0.01"
              value={config.consultingRate}
              onChange={(e) => setConfig({...config, consultingRate: Number(e.target.value)})}
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="bau-resources">BAU Resources</Label>
            <Input
              id="bau-resources"
              type="number"
              value={config.bauResources}
              onChange={(e) => setConfig({...config, bauResources: Number(e.target.value)})}
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="bau-weekly-rate">BAU Weekly Rate ($)</Label>
            <Input
              id="bau-weekly-rate"
              type="number"
              step="0.01"
              value={config.bauWeeklyRate}
              onChange={(e) => setConfig({...config, bauWeeklyRate: Number(e.target.value)})}
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="consulting-weeks">Consulting Weeks</Label>
            <Input
              id="consulting-weeks"
              type="number"
              value={config.consultingWeeks}
              onChange={(e) => setConfig({...config, consultingWeeks: Number(e.target.value)})}
              className="mt-1"
            />
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded border">
          <p className="text-sm text-blue-800">
            <strong>Preview:</strong> License: ${(config.deviceCount * config.licenseUnitCost).toLocaleString()} | 
            AI: ${(config.deviceCount * config.aiLicenseUnitCost).toLocaleString()} | 
            Consulting: ${config.consultingRate.toLocaleString()} | 
            BAU Annual: ${(config.bauResources * config.bauWeeklyRate * 52).toLocaleString()}
          </p>
        </div>
      </div>

      {/* BOM Items Table */}
      <div className="border rounded-lg overflow-hidden">
        <div className="bg-muted p-4 flex items-center justify-between">
          <h3 className="font-semibold">BOM Items ({bomItems.length})</h3>
          <Button onClick={addItem} size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="p-3 text-left text-sm font-medium">Category</th>
                <th className="p-3 text-left text-sm font-medium">Component</th>
                <th className="p-3 text-left text-sm font-medium">Description</th>
                <th className="p-3 text-left text-sm font-medium">Quantity</th>
                <th className="p-3 text-left text-sm font-medium">Unit</th>
                <th className="p-3 text-left text-sm font-medium">Unit Cost</th>
                <th className="p-3 text-left text-sm font-medium">Total Cost</th>
                <th className="p-3 text-left text-sm font-medium">Vendor</th>
                <th className="p-3 text-left text-sm font-medium">Notes</th>
                <th className="p-3 text-left text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bomItems.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="p-3">
                    <Input
                      value={item.category || ''}
                      onChange={(e) => updateItem(item.id, 'category', e.target.value)}
                      placeholder="Category"
                      className="min-w-[120px]"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      value={item.item || ''}
                      onChange={(e) => updateItem(item.id, 'item', e.target.value)}
                      placeholder="Component"
                      className="min-w-[150px]"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      value={item.description || ''}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      placeholder="Description"
                      className="min-w-[200px]"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      type="number"
                      value={item.quantity || 0}
                      onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                      className="min-w-[80px]"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      value={item.unit || ''}
                      onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                      placeholder="Unit"
                      className="min-w-[80px]"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      type="number"
                      step="0.01"
                      value={item.unitCost || 0}
                      onChange={(e) => updateItem(item.id, 'unitCost', Number(e.target.value))}
                      className="min-w-[100px]"
                    />
                  </td>
                  <td className="p-3">
                    <div className="min-w-[100px] font-medium">
                      ${(item.totalCost || 0).toLocaleString()}
                    </div>
                  </td>
                  <td className="p-3">
                    <Input
                      value={item.vendor || ''}
                      onChange={(e) => updateItem(item.id, 'vendor', e.target.value)}
                      placeholder="Vendor"
                      className="min-w-[100px]"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      value={item.notes || ''}
                      onChange={(e) => updateItem(item.id, 'notes', e.target.value)}
                      placeholder="Notes"
                      className="min-w-[120px]"
                    />
                  </td>
                  <td className="p-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteItem(item.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t">
        <div className="text-sm text-muted-foreground">
          Total Items: {bomItems.length} | 
          Total Cost: ${bomItems.reduce((sum, item) => sum + (item.totalCost || 0), 0).toLocaleString()}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Save BOM
          </Button>
        </div>
      </div>
    </div>
  );
}