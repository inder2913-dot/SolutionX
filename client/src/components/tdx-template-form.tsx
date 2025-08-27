import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Save, Calculator } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TdxTemplateRow {
  id: string;
  component: string;
  description: string;
  resourceType: string;
  resourceBand: string;
  effortsWeeks: number;
  quantity: number;
  licenseRequired: string;
  licenseType: string;
  unitCost: number;
  totalCost: number;
  notes: string;
}

interface TdxTemplateFormProps {
  dealId: string;
  onSave: (data: TdxTemplateRow[]) => void;
  onCancel: () => void;
}

const resourceTypes = [
  "License",
  "DW Architect",
  "Consultant", 
  "Project Manager",
  "Business Analyst",
  "QA Engineer",
  "DevOps Engineer",
  "UI/UX Designer",
  "Technical Writer"
];

const resourceBands = [
  "Junior (Band 1)",
  "Mid-Level (Band 2)", 
  "Senior (Band 3)",
  "Lead (Band 4)",
  "Principal (Band 5)"
];

const licenseTypes = [
  "None",
  "Development License",
  "Production License", 
  "Enterprise License",
  "Standard License",
  "Professional License"
];

export default function TdxTemplateForm({ dealId, onSave, onCancel }: TdxTemplateFormProps) {
  const [rows, setRows] = useState<TdxTemplateRow[]>([
    {
      id: "1",
      component: "License Cost English",
      description: "Per device/annum",
      resourceType: "License",
      resourceBand: "Standard",
      effortsWeeks: 52,
      quantity: 4800,
      licenseRequired: "Yes",
      licenseType: "Device License",
      unitCost: 10,
      totalCost: 48000,
      notes: "No markup added"
    },
    {
      id: "2", 
      component: "AI Intelligence Package (Optional)",
      description: "Per device/annum",
      resourceType: "License",
      resourceBand: "Premium",
      effortsWeeks: 52,
      quantity: 4800,
      licenseRequired: "Yes",
      licenseType: "AI License",
      unitCost: 3,
      totalCost: 14400,
      notes: "No markup added"
    },
    {
      id: "3",
      component: "Consulting, Governance and Implementation",
      description: "Fixed / OneTime",
      resourceType: "Consultant",
      resourceBand: "Senior (Band 3)",
      effortsWeeks: 12,
      quantity: 1,
      licenseRequired: "No",
      licenseType: "None",
      unitCost: 20721.25,
      totalCost: 20721.25,
      notes: "Presto rates"
    },
    {
      id: "4",
      component: "BAU",
      description: "Resource/annum",
      resourceType: "DW Architect",
      resourceBand: "G7-G10 (Offshore)",
      effortsWeeks: 60,
      quantity: 1,
      licenseRequired: "No",
      licenseType: "None",
      unitCost: 147000,
      totalCost: 147000,
      notes: "ITO - IMS - Workplace Engineering Track Specialist"
    }
  ]);

  const { toast } = useToast();

  const addRow = () => {
    const newRow: TdxTemplateRow = {
      id: Date.now().toString(),
      component: "",
      description: "",
      resourceType: "Developer",
      resourceBand: "Mid-Level (Band 2)",
      effortsWeeks: 1,
      quantity: 1,
      licenseRequired: "No", 
      licenseType: "None",
      unitCost: 0,
      totalCost: 0,
      notes: "Notes"
    };
    setRows([...rows, newRow]);
  };

  const deleteRow = (id: string) => {
    if (rows.length > 1) {
      setRows(rows.filter(row => row.id !== id));
    }
  };

  const updateRow = (id: string, field: keyof TdxTemplateRow, value: any) => {
    setRows(rows.map(row => {
      if (row.id === id) {
        const updatedRow = { ...row, [field]: value };
        
        // Auto-calculate total cost when relevant fields change
        if (field === 'effortsWeeks' || field === 'quantity' || field === 'unitCost') {
          updatedRow.totalCost = updatedRow.effortsWeeks * updatedRow.quantity * updatedRow.unitCost;
        }
        
        return updatedRow;
      }
      return row;
    }));
  };

  const calculateTotals = () => {
    const totalEfforts = rows.reduce((sum, row) => sum + (row.effortsWeeks * row.quantity), 0);
    const totalCost = rows.reduce((sum, row) => sum + row.totalCost, 0);
    const totalResources = rows.reduce((sum, row) => sum + row.quantity, 0);
    
    return { totalEfforts, totalCost, totalResources };
  };

  const handleSave = () => {
    // Validate required fields
    const hasEmptyFields = rows.some(row => 
      !row.component.trim() || !row.description.trim() || row.effortsWeeks <= 0
    );
    
    if (hasEmptyFields) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields (Component, Description, Efforts)",
        variant: "destructive"
      });
      return;
    }
    
    onSave(rows);
    toast({
      title: "Success", 
      description: "TDx template saved successfully"
    });
  };

  const { totalEfforts, totalCost, totalResources } = calculateTotals();

  return (
    <div className="space-y-6" data-testid="tdx-template-form">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">TDx Solution Template Configuration</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Configure resources, efforts, and licensing requirements for your TDx solution
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={addRow} data-testid="button-add-row">
                <Plus className="w-4 h-4 mr-2" />
                Add Row
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* Excel-like Table */}
          <div className="border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-2 text-left text-xs font-semibold border-r">Component</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">Description</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">Resource Type</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">Resource Band</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">Efforts (Weeks)</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">Quantity</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">License Required</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">License Type</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">Unit Cost ($)</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">Total Cost ($)</th>
                    <th className="p-2 text-left text-xs font-semibold border-r">Notes</th>
                    <th className="p-2 text-left text-xs font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={row.id} className={`border-b ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}`}>
                      <td className="p-1 border-r">
                        <Input
                          value={row.component}
                          onChange={(e) => updateRow(row.id, 'component', e.target.value)}
                          className="border-0 bg-transparent text-xs"
                          placeholder="Component name"
                          data-testid={`input-component-${row.id}`}
                        />
                      </td>
                      <td className="p-1 border-r">
                        <Input
                          value={row.description}
                          onChange={(e) => updateRow(row.id, 'description', e.target.value)}
                          className="border-0 bg-transparent text-xs"
                          placeholder="Description"
                          data-testid={`input-description-${row.id}`}
                        />
                      </td>
                      <td className="p-1 border-r">
                        <Select 
                          value={row.resourceType} 
                          onValueChange={(value) => updateRow(row.id, 'resourceType', value)}
                        >
                          <SelectTrigger className="border-0 bg-transparent text-xs h-8" data-testid={`select-resource-type-${row.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {resourceTypes.map(type => (
                              <SelectItem key={type} value={type}>{type}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-1 border-r">
                        <Select 
                          value={row.resourceBand} 
                          onValueChange={(value) => updateRow(row.id, 'resourceBand', value)}
                        >
                          <SelectTrigger className="border-0 bg-transparent text-xs h-8" data-testid={`select-resource-band-${row.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {resourceBands.map(band => (
                              <SelectItem key={band} value={band}>{band}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-1 border-r">
                        <Input
                          type="number"
                          value={row.effortsWeeks}
                          onChange={(e) => updateRow(row.id, 'effortsWeeks', parseInt(e.target.value) || 0)}
                          className="border-0 bg-transparent text-xs"
                          min="0"
                          data-testid={`input-efforts-${row.id}`}
                        />
                      </td>
                      <td className="p-1 border-r">
                        <Input
                          type="number"
                          value={row.quantity}
                          onChange={(e) => updateRow(row.id, 'quantity', parseInt(e.target.value) || 0)}
                          className="border-0 bg-transparent text-xs"
                          min="1"
                          data-testid={`input-quantity-${row.id}`}
                        />
                      </td>
                      <td className="p-1 border-r">
                        <Select 
                          value={row.licenseRequired} 
                          onValueChange={(value) => updateRow(row.id, 'licenseRequired', value)}
                        >
                          <SelectTrigger className="border-0 bg-transparent text-xs h-8" data-testid={`select-license-required-${row.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Yes">Yes</SelectItem>
                            <SelectItem value="No">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-1 border-r">
                        <Select 
                          value={row.licenseType} 
                          onValueChange={(value) => updateRow(row.id, 'licenseType', value)}
                          disabled={row.licenseRequired === "No"}
                        >
                          <SelectTrigger className="border-0 bg-transparent text-xs h-8" data-testid={`select-license-type-${row.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {licenseTypes.map(type => (
                              <SelectItem key={type} value={type}>{type}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-1 border-r">
                        <Input
                          type="number"
                          value={row.unitCost}
                          onChange={(e) => updateRow(row.id, 'unitCost', parseFloat(e.target.value) || 0)}
                          className="border-0 bg-transparent text-xs"
                          min="0"
                          step="100"
                          data-testid={`input-unit-cost-${row.id}`}
                        />
                      </td>
                      <td className="p-1 border-r">
                        <div className="text-xs font-semibold px-2 py-1">
                          ${row.totalCost.toLocaleString()}
                        </div>
                      </td>
                      <td className="p-1 border-r">
                        <Input
                          value={row.notes}
                          onChange={(e) => updateRow(row.id, 'notes', e.target.value)}
                          className="border-0 bg-transparent text-xs"
                          placeholder="Notes"
                          data-testid={`input-notes-${row.id}`}
                        />
                      </td>
                      <td className="p-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteRow(row.id)}
                          disabled={rows.length === 1}
                          className="h-6 w-6 p-0"
                          data-testid={`button-delete-${row.id}`}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary Section */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Total Efforts</p>
                  <p className="text-lg font-semibold">{totalEfforts} weeks</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-green-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Total Cost</p>
                  <p className="text-lg font-semibold">${totalCost.toLocaleString()}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-purple-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Total Resources</p>
                  <p className="text-lg font-semibold">{totalResources}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-orange-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Components</p>
                  <p className="text-lg font-semibold">{rows.length}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 mt-6">
            <Button variant="outline" onClick={onCancel} data-testid="button-cancel">
              Cancel
            </Button>
            <Button onClick={handleSave} data-testid="button-save">
              <Save className="w-4 h-4 mr-2" />
              Save Template
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}