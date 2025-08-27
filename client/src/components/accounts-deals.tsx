import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Building2, 
  Users, 
  MapPin, 
  Briefcase,
  Monitor,
  Home,
  Cloud,
  Wifi,
  ArrowRight
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { insertDealSchema } from "@shared/schema";
import { z } from "zod";
import DealDetail from "./deal-detail";

const createDealSchema = insertDealSchema.extend({
  dealName: z.string().min(1, "Deal name is required"),
  clientName: z.string().min(1, "Client name is required"),
  clientLocation: z.string().min(1, "Client location is required"),
  industry: z.string().min(1, "Industry is required"),
  scope: z.string().min(1, "Scope is required"),
  userBase: z.number().min(1, "User base must be at least 1"),
  deviceBase: z.number().min(1, "Device base must be at least 1"),
  headquarters: z.string().min(1, "Headquarters is required"),
  totalSites: z.number().min(1, "Total sites must be at least 1"),
});

type CreateDealFormData = z.infer<typeof createDealSchema>;

export default function AccountsDeals() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<CreateDealFormData>>({
    userBase: 0,
    deviceBase: 0,
    totalSites: 0,
    dedicatedSites: 0,
    dispatchSites: 0,
    remoteSites: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const { data: deals = [] } = useQuery({
    queryKey: ["/api/deals"],
  }) as { data: any[] };

  const createDeal = useMutation({
    mutationFn: async (data: CreateDealFormData) => {
      return apiRequest("POST", "/api/deals", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deals"] });
      toast({
        title: "Success",
        description: "Deal created successfully",
      });
      setShowCreateDialog(false);
      setFormData({
        userBase: 0,
        deviceBase: 0,
        totalSites: 0,
        dedicatedSites: 0,
        dispatchSites: 0,
        remoteSites: 0,
      });
      setErrors({});
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create deal",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    try {
      // Add ownerId before validation  
      const formDataWithOwner = { ...formData, ownerId: "03028991-ba1b-4856-9376-803a1372921f" };
      console.log("Form data before validation:", formDataWithOwner);
      const validatedData = createDealSchema.parse(formDataWithOwner);
      console.log("Validation passed, submitting:", validatedData);
      createDeal.mutate(validatedData);
    } catch (error) {
      console.error("Validation error:", error);
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        console.log("Validation errors:", newErrors);
        setErrors(newErrors);
        toast({
          title: "Validation Error",
          description: "Please check the form fields and try again",
          variant: "destructive",
        });
      }
    }
  };

  const handleInputChange = (field: keyof CreateDealFormData, value: string | number) => {
    // Ensure numeric fields are stored as numbers
    const numericFields = ['userBase', 'deviceBase', 'totalSites', 'dedicatedSites', 'dispatchSites', 'remoteSites'];
    const processedValue = numericFields.includes(field) 
      ? (typeof value === 'string' ? parseInt(value) || 0 : value)
      : value;
      
    setFormData(prev => ({ ...prev, [field]: processedValue }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const industries = [
    "Financial Services",
    "Healthcare",
    "Manufacturing",
    "Retail",
    "Technology",
    "Energy",
    "Government",
    "Education",
    "Telecommunications",
    "Transportation",
    "Other"
  ];

  const scopes = [
    "Digital Workplace",
    "Cloud Migration",
    "Infrastructure Modernization",
    "Digital Transformation",
    "IT Operations",
    "Security Enhancement",
    "Application Development",
    "Data & Analytics",
    "Other"
  ];

  // Show deal detail view if a deal is selected
  if (selectedDealId) {
    return (
      <DealDetail 
        dealId={selectedDealId} 
        onBack={() => setSelectedDealId(null)} 
      />
    );
  }

  return (
    <div className="space-y-6" data-testid="accounts-deals-main">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Accounts & Deals</h2>
          <p className="text-muted-foreground mt-1">Manage client accounts and project deals</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button data-testid="button-create-deal">
                <Plus className="w-4 h-4 mr-2" />
                Create Deal
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="dialog-create-deal">
              <DialogHeader>
                <DialogTitle>Create New Deal</DialogTitle>
                <DialogDescription>
                  Enter the deal information and client requirements
                </DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="basic">Basic Information</TabsTrigger>
                  <TabsTrigger value="sites">Site Details</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4 mt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dealName">Deal Name *</Label>
                      <Input
                        id="dealName"
                        value={formData.dealName || ""}
                        onChange={(e) => handleInputChange("dealName", e.target.value)}
                        placeholder="e.g., Microsoft Digital Transformation"
                        data-testid="input-deal-name"
                      />
                      {errors.dealName && <p className="text-sm text-red-500 mt-1">{errors.dealName}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="clientName">Client Name *</Label>
                      <Input
                        id="clientName"
                        value={formData.clientName || ""}
                        onChange={(e) => handleInputChange("clientName", e.target.value)}
                        placeholder="e.g., Microsoft Corporation"
                        data-testid="input-client-name"
                      />
                      {errors.clientName && <p className="text-sm text-red-500 mt-1">{errors.clientName}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="clientLocation">Client Location *</Label>
                      <Input
                        id="clientLocation"
                        value={formData.clientLocation || ""}
                        onChange={(e) => handleInputChange("clientLocation", e.target.value)}
                        placeholder="e.g., Redmond, WA, USA"
                        data-testid="input-client-location"
                      />
                      {errors.clientLocation && <p className="text-sm text-red-500 mt-1">{errors.clientLocation}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="industry">Industry *</Label>
                      <Select value={formData.industry || ""} onValueChange={(value) => handleInputChange("industry", value)}>
                        <SelectTrigger data-testid="select-industry">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {industries.map((industry) => (
                            <SelectItem key={industry} value={industry}>
                              {industry}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.industry && <p className="text-sm text-red-500 mt-1">{errors.industry}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="scope">Scope *</Label>
                      <Select value={formData.scope || ""} onValueChange={(value) => handleInputChange("scope", value)}>
                        <SelectTrigger data-testid="select-scope">
                          <SelectValue placeholder="Select project scope" />
                        </SelectTrigger>
                        <SelectContent>
                          {scopes.map((scope) => (
                            <SelectItem key={scope} value={scope}>
                              {scope}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.scope && <p className="text-sm text-red-500 mt-1">{errors.scope}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="headquarters">Headquarters *</Label>
                      <Input
                        id="headquarters"
                        value={formData.headquarters || ""}
                        onChange={(e) => handleInputChange("headquarters", e.target.value)}
                        placeholder="e.g., One Microsoft Way, Redmond"
                        data-testid="input-headquarters"
                      />
                      {errors.headquarters && <p className="text-sm text-red-500 mt-1">{errors.headquarters}</p>}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="userBase">User Base *</Label>
                      <Input
                        id="userBase"
                        type="number"
                        value={formData.userBase || ""}
                        onChange={(e) => handleInputChange("userBase", parseInt(e.target.value) || 0)}
                        placeholder="e.g., 5000"
                        data-testid="input-user-base"
                      />
                      {errors.userBase && <p className="text-sm text-red-500 mt-1">{errors.userBase}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="deviceBase">Device Base *</Label>
                      <Input
                        id="deviceBase"
                        type="number"
                        value={formData.deviceBase || ""}
                        onChange={(e) => handleInputChange("deviceBase", parseInt(e.target.value) || 0)}
                        placeholder="e.g., 6000"
                        data-testid="input-device-base"
                      />
                      {errors.deviceBase && <p className="text-sm text-red-500 mt-1">{errors.deviceBase}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="totalSites">Total Sites *</Label>
                      <Input
                        id="totalSites"
                        type="number"
                        value={formData.totalSites || ""}
                        onChange={(e) => handleInputChange("totalSites", parseInt(e.target.value) || 0)}
                        placeholder="e.g., 25"
                        data-testid="input-total-sites"
                      />
                      {errors.totalSites && <p className="text-sm text-red-500 mt-1">{errors.totalSites}</p>}
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="sites" className="space-y-4 mt-4">
                  <p className="text-sm text-muted-foreground">
                    Optional: Provide additional details about site distribution
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="dedicatedSites">Dedicated Sites</Label>
                      <Input
                        id="dedicatedSites"
                        type="number"
                        value={formData.dedicatedSites || ""}
                        onChange={(e) => handleInputChange("dedicatedSites", parseInt(e.target.value) || 0)}
                        placeholder="e.g., 10"
                        data-testid="input-dedicated-sites"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Sites with dedicated infrastructure</p>
                    </div>
                    
                    <div>
                      <Label htmlFor="dispatchSites">Dispatch Sites</Label>
                      <Input
                        id="dispatchSites"
                        type="number"
                        value={formData.dispatchSites || ""}
                        onChange={(e) => handleInputChange("dispatchSites", parseInt(e.target.value) || 0)}
                        placeholder="e.g., 8"
                        data-testid="input-dispatch-sites"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Sites for service dispatch operations</p>
                    </div>
                    
                    <div>
                      <Label htmlFor="remoteSites">Remote Sites</Label>
                      <Input
                        id="remoteSites"
                        type="number"
                        value={formData.remoteSites || ""}
                        onChange={(e) => handleInputChange("remoteSites", parseInt(e.target.value) || 0)}
                        placeholder="e.g., 7"
                        data-testid="input-remote-sites"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Sites with remote workers</p>
                    </div>
                  </div>
                  
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="text-sm font-medium mb-2">Site Type Descriptions:</h4>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Home className="w-3 h-3" />
                        <span><strong>Dedicated Sites:</strong> Corporate offices with dedicated IT infrastructure and on-site support</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Wifi className="w-3 h-3" />
                        <span><strong>Dispatch Sites:</strong> Field service locations for dispatching technicians and support staff</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Cloud className="w-3 h-3" />
                        <span><strong>Remote Sites:</strong> Locations with primarily remote workers accessing cloud-based resources</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSubmit}
                  disabled={createDeal.isPending}
                  data-testid="button-submit-deal"
                >
                  {createDeal.isPending ? "Creating..." : "Create Deal"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="deals-grid">
        {deals.map((deal: any) => (
          <Card 
            key={deal.id} 
            className="hover-lift cursor-pointer transition-all duration-200 hover:shadow-lg" 
            onClick={() => setSelectedDealId(deal.id)}
            data-testid={`deal-${deal.id}`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{deal.dealName}</CardTitle>
                    <p className="text-sm text-muted-foreground">{deal.clientName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={deal.status === "active" ? "default" : "secondary"}>
                    {deal.status}
                  </Badge>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{deal.clientLocation}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="w-4 h-4 text-muted-foreground" />
                  <span>{deal.industry} • {deal.scope}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{deal.userBase.toLocaleString()} users • {deal.deviceBase.toLocaleString()} devices</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Monitor className="w-4 h-4 text-muted-foreground" />
                  <span>{deal.totalSites} total sites</span>
                </div>
                
                {(deal.dedicatedSites || deal.dispatchSites || deal.remoteSites) && (
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground mb-1">Site Distribution:</p>
                    <div className="flex gap-2 text-xs">
                      {deal.dedicatedSites > 0 && <Badge variant="outline">{deal.dedicatedSites} Dedicated</Badge>}
                      {deal.dispatchSites > 0 && <Badge variant="outline">{deal.dispatchSites} Dispatch</Badge>}
                      {deal.remoteSites > 0 && <Badge variant="outline">{deal.remoteSites} Remote</Badge>}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        
        {deals.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No Deals Yet</h3>
            <p className="text-muted-foreground mb-4">Create your first deal to get started with account management.</p>
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create First Deal
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}