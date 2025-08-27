import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { 
  ArrowLeft, 
  Package,
  Trash2, 
  Plus, 
  Save, 
  X,
  GitBranch,
  Check,
  ChevronsUpDown,
  Download,
  FileText,
  FileSpreadsheet,
  FileType,
  Bookmark
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface BomEditorProps {
  bomId: string;
  dealId: string;
  onBack: () => void;
}

// Predefined options for dropdowns
const CATEGORIES = [
  'License Unit Cost',
  'AI License Unit Cost',
  'Device Count',
  'Planning, Implementation and UAT',
  'Functional Testing',
  'Deployment',
  'ITSM Integration', 
  'Project Governance',
  'BAU Operations',
  'Monitoring & Support',
  'Maintenance & Updates',
  'Service Management',
  'Project Coordination',
  'License Cost',
  'Software License',
  'AI Platform License'
];

const COMPONENTS = [
  'DW Architect',
  'DW SME', 
  'SCCM & APF SME',
  'Service Now Developer/Architect (Optional)',
  'Project Manager',
  'Service Now Administrator',
  'Project Coordinator',
  'Base License',
  'AI License'
];

const DESCRIPTIONS = [
  'ITO - IMS - Workplace Engineering Track Consultant',
  'ITO - IMS - Workplace Engineering Track Specialist',
  'ITO-IMS-ESMI Architect',
  'ITO - IMS - Project Manager',
  'ITO-IMS-ESMI Specialist',
  'ITO - IMS - Project Coordination'
];

const LOCATIONS = [
  'Offshore',
  'Onsite'
];

const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Armenia', 'Australia',
  'Austria', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Belarus', 'Belgium',
  'Bolivia', 'Bosnia and Herzegovina', 'Brazil', 'Bulgaria', 'Cambodia', 'Canada',
  'Chile', 'China', 'Colombia', 'Croatia', 'Czech Republic', 'Denmark',
  'Ecuador', 'Egypt', 'Estonia', 'Finland', 'France', 'Georgia',
  'Germany', 'Ghana', 'Greece', 'Hungary', 'Iceland', 'India',
  'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy',
  'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kuwait', 'Latvia',
  'Lebanon', 'Lithuania', 'Luxembourg', 'Malaysia', 'Mexico', 'Morocco',
  'Nepal', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Pakistan',
  'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania',
  'Russia', 'Saudi Arabia', 'Serbia', 'Singapore', 'Slovakia', 'Slovenia',
  'South Africa', 'South Korea', 'Spain', 'Sri Lanka', 'Sweden', 'Switzerland',
  'Thailand', 'Turkey', 'UAE', 'Ukraine', 'United Kingdom', 'United States',
  'Uruguay', 'Vietnam'
];

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CHF', symbol: 'Fr.', name: 'Swiss Franc' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar' },
  { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone' },
  { code: 'SEK', symbol: 'kr', name: 'Swedish Krona' },
  { code: 'DKK', symbol: 'kr', name: 'Danish Krone' },
  { code: 'PLN', symbol: 'zł', name: 'Polish Zloty' },
  { code: 'CZK', symbol: 'Kč', name: 'Czech Koruna' },
  { code: 'HUF', symbol: 'Ft', name: 'Hungarian Forint' },
  { code: 'RON', symbol: 'lei', name: 'Romanian Leu' },
  { code: 'BGN', symbol: 'лв', name: 'Bulgarian Lev' },
  { code: 'HRK', symbol: 'kn', name: 'Croatian Kuna' },
  { code: 'RSD', symbol: 'дин', name: 'Serbian Dinar' },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira' },
  { code: 'RUB', symbol: '₽', name: 'Russian Ruble' },
  { code: 'UAH', symbol: '₴', name: 'Ukrainian Hryvnia' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
  { code: 'MXN', symbol: '$', name: 'Mexican Peso' },
  { code: 'ARS', symbol: '$', name: 'Argentine Peso' },
  { code: 'CLP', symbol: '$', name: 'Chilean Peso' },
  { code: 'COP', symbol: '$', name: 'Colombian Peso' },
  { code: 'PEN', symbol: 'S/', name: 'Peruvian Sol' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
  { code: 'EGP', symbol: '£', name: 'Egyptian Pound' },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
  { code: 'GHS', symbol: '₵', name: 'Ghanaian Cedi' },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' },
  { code: 'MAD', symbol: 'د.م.', name: 'Moroccan Dirham' },
  { code: 'TND', symbol: 'د.ت', name: 'Tunisian Dinar' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
  { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal' },
  { code: 'QAR', symbol: '﷼', name: 'Qatari Riyal' },
  { code: 'BHD', symbol: '.د.ب', name: 'Bahraini Dinar' },
  { code: 'OMR', symbol: '﷼', name: 'Omani Rial' },
  { code: 'KWD', symbol: 'د.ك', name: 'Kuwaiti Dinar' },
  { code: 'JOD', symbol: 'د.ا', name: 'Jordanian Dinar' },
  { code: 'LBP', symbol: '£', name: 'Lebanese Pound' },
  { code: 'ILS', symbol: '₪', name: 'Israeli Shekel' },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won' },
  { code: 'THB', symbol: '฿', name: 'Thai Baht' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit' },
  { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah' },
  { code: 'PHP', symbol: '₱', name: 'Philippine Peso' },
  { code: 'VND', symbol: '₫', name: 'Vietnamese Dong' },
  { code: 'TWD', symbol: 'NT$', name: 'Taiwan Dollar' },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar' }
];

// Helper function to convert duration to weeks based on duration unit
const convertDurationToWeeks = (duration: number, durationUnit: string): number => {
  switch (durationUnit) {
    case 'Weeks':
      return duration;
    case 'Months':
      return duration * 4; // 4 weeks per month
    case 'Years':
      return duration * 52; // Weeks per year
    default:
      return duration; // Default to weeks if unit is not recognized
  }
};

// Helper function to convert duration to years for license cost calculations
const convertDurationToYears = (duration: number, durationUnit: string): number => {
  switch (durationUnit) {
    case 'Weeks':
      return duration / 52; // Convert weeks to years
    case 'Months':
      return duration / 12; // Convert months to years
    case 'Years':
      return duration; // Already in years
    default:
      return duration; // Default to years if unit is not recognized
  }
};

interface ComboboxProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  className?: string;
}

function Combobox({ value, onChange, options, placeholder, className }: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  // Sync inputValue with value prop
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("justify-between text-xs", className)}
        >
          <input
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              onChange(e.target.value);
            }}
            placeholder={placeholder}
            className="flex-1 bg-transparent border-none outline-none text-xs"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setOpen(false);
              }
            }}
          />
          <ChevronsUpDown className="ml-2 h-3 w-3 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput placeholder={`Search ${placeholder.toLowerCase()}...`} className="text-xs" />
          <CommandEmpty>No option found.</CommandEmpty>
          <CommandGroup className="max-h-48 overflow-auto">
            {options.map((option) => (
              <CommandItem
                key={option}
                value={option}
                onSelect={() => {
                  setInputValue(option);
                  onChange(option);
                  setOpen(false);
                }}
                className="text-xs"
              >
                <Check
                  className={cn(
                    "mr-2 h-3 w-3",
                    value === option ? "opacity-100" : "opacity-0"
                  )}
                />
                {option}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export default function BomEditor({ bomId, dealId, onBack }: BomEditorProps) {
  const { toast } = useToast();
  
  const { data: bom } = useQuery({
    queryKey: ["/api/boms", bomId],
    queryFn: () => fetch(`/api/boms/${bomId}`).then(res => res.json()),
  });

  const [bomItems, setBomItems] = useState<any[]>([]);
  const [consultingItems, setConsultingItems] = useState<any[]>([]);
  const [bauItems, setBauItems] = useState<any[]>([]);
  const [licenseItems, setLicenseItems] = useState<any[]>([]);
  const [bomName, setBomName] = useState('');
  const [bomDescription, setBomDescription] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCIES[0]); // Default to USD
  
  // Template saving state
  const [showSaveTemplateDialog, setShowSaveTemplateDialog] = useState(false);
  const [templateName, setTemplateName] = useState("");
  const [templateDescription, setTemplateDescription] = useState("");
  
  // Separate location settings for consulting and BAU
  const [consultingLocationSettings, setConsultingLocationSettings] = useState({
    offshore: {
      country: '',
      wagesPerHour: 35,
      workingHoursPerDay: ''
    },
    onsite: {
      country: '',
      wagesPerHour: 150,
      workingHoursPerDay: ''
    }
  });
  
  const [bauLocationSettings, setBauLocationSettings] = useState({
    offshore: {
      country: '',
      wagesPerHour: 35,
      workingHoursPerDay: ''
    },
    onsite: {
      country: '',
      wagesPerHour: 150,
      workingHoursPerDay: ''
    }
  });
  
  // Helper function to format currency
  const formatCurrency = (amount: number) => {
    return `${selectedCurrency.symbol}${amount.toLocaleString()}`;
  };
  
  // Configuration state
  const [selectedSolution, setSelectedSolution] = useState('');
  const [nexthinkConfig, setNexthinkConfig] = useState({
    // Global device count for all SKUs
    totalDevices: 4000,
    // License labels and values
    workplaceExperienceLabel: 'MSP Workplace Experience Bundle - Nexthink Infinity subscription - Base',
    workplaceExperienceVolume: 4000,
    workplaceExperienceUnitPrice: 15.00,
    employeeEngagementLabel: 'MSP Employee Engagement - Nexthink Infinity subscription (included in base)',
    employeeEngagementVolume: 4000,
    employeeEngagementUnitPrice: 0.00,
    endpointAmplifyLabel: 'MSP Endpoint Amplify - Nexthink Infinity Subscription (included in base)',
    endpointAmplifyVolume: 4000,
    endpointAmplifyUnitPrice: 0.00,
    endpointExperienceCentralLabel: 'MSP Endpoint Experience Central - Nexthink Infinity Subscription – add on product',
    endpointExperienceCentralVolume: 4000,
    endpointExperienceCentralUnitPrice: 3.15,
    collaborationExperienceLabel: 'MSP Collaboration Experience - Nexthink Infinity Subscription – add on product',
    collaborationExperienceVolume: 4000,
    collaborationExperienceUnitPrice: 2.10,
    applicationExperienceLabel: 'MSP Application Experience - Nexthink Infinity subscription – add on product',
    applicationExperienceVolume: 4000,
    applicationExperienceUnitPrice: 2.50,
    flowLabel: 'MSP Flow - Nexthink Infinity subscription – add on product',
    flowVolume: 4000,
    flowUnitPrice: 6.00,
    // Consulting settings
    consultingWeeks: 12,
    consultingHourlyRate: 150,
    consultingPerDayHours: 8,
    consultingResources: 2.4,
    resourceBand: 'G7-G10 (Offshore)',
    // BAU settings
    bauHourlyRate: 75,
    bauPerDayHours: 8,
    bauResources: 1,
    bauWeeks: 52,
    bauResourceBand: 'G7-G10 (Offshore)',
    dealDuration: 12,
    dealDurationUnit: 'Months'
  });
  const [config, setConfig] = useState({
    licenseUnitCost: 10,
    aiLicenseUnitCost: 3,
    deviceCount: 4800,
    // Global device count for Systrack SKUs
    totalDevices: 4800,
    consultingWeeks: 12,
    consultingHourlyRate: 150,
    consultingPerDayHours: 8,
    consultingResources: 2.4, // Total FTE from consulting breakdown (0.5+1+0.5+0.25+0.15)
    bauHourlyRate: 75, // BAU hourly rate
    bauPerDayHours: 8, // BAU per day hours
    bauResources: 1,
    bauWeeks: 52, // BAU duration in weeks (1 year default)
    resourceBand: 'G7-G10 (Offshore)',
    bauResourceBand: 'G7-G10 (Offshore)',
    dealDuration: 12,
    dealDurationUnit: 'Months',
    // Custom field labels
    licenseLabel: 'License Unit Cost',
    aiLicenseLabel: 'AI License Unit Cost',
    deviceCountLabel: 'Device Count',
    assistModuleLabel: 'Assist Module Pack',
    assistModuleUnitCost: 5,
    assistModuleQuantity: 100,
    licenseDeviceCount: 4800,
    aiLicenseDeviceCount: 4800
  });

  // Initialize form data when BOM loads
  useEffect(() => {
    if (bom) {
      // First restore configuration before items
      if (bom.config) {
        setConfig(bom.config);
        
        // Load selected solution and nexthink config
        if (bom.config.selectedSolution) {
          setSelectedSolution(bom.config.selectedSolution);
        } else {
          // Default to Systrack if no saved solution
          setSelectedSolution('Systrack');
        }
        if (bom.config.nexthinkConfig) {
          setNexthinkConfig(prev => ({ ...prev, ...bom.config.nexthinkConfig }));
        }
      } else {
        // Default to Systrack for new BOMs
        setSelectedSolution('Systrack');
      }
      
      // Use saved separate arrays if available, otherwise filter from combined items
      if (bom.licenseItems && bom.consultingItems && bom.bauItems) {
        setLicenseItems(bom.licenseItems);
        setConsultingItems(bom.consultingItems);
        setBauItems(bom.bauItems);
      } else {
        // Fallback to filtering from combined items (for backward compatibility)
        const allItems = bom.items || [];
        
        const consulting = allItems.filter((item: any) => 
          item.id?.startsWith('consulting-')
        );
        const bau = allItems.filter((item: any) => 
          item.id?.startsWith('bau-')
        );
        const license = allItems.filter((item: any) => 
          item.id?.startsWith('license-')
        );
        
        setConsultingItems(consulting);
        setBauItems(bau);
        setLicenseItems(license);
      }
      
      // Set overall items (summary items)
      const allItems = bom.items || [];
      const overall = allItems.filter((item: any) => 
        item.id?.startsWith('overall-')
      );
      setBomItems(overall);
      
      setBomName(bom.name || '');
      setBomDescription(bom.description || '');
      
      // Restore other settings
      if (bom.currency) {
        setSelectedCurrency(bom.currency);
      }
      
      // Load consulting location settings - prioritize new format over old
      if (bom.consultingLocationSettings) {
        // Use new format (consulting_location_settings column)
        setConsultingLocationSettings({
          offshore: {
            country: bom.consultingLocationSettings.offshore?.country || '',
            wagesPerHour: bom.consultingLocationSettings.offshore?.wagesPerHour || 35,
            workingHoursPerDay: bom.consultingLocationSettings.offshore?.workingHoursPerDay || ''
          },
          onsite: {
            country: bom.consultingLocationSettings.onsite?.country || '',
            wagesPerHour: bom.consultingLocationSettings.onsite?.wagesPerHour || 150,
            workingHoursPerDay: bom.consultingLocationSettings.onsite?.workingHoursPerDay || ''
          }
        });
      } else if (bom.locationSettings) {
        // Fallback to old format ONLY if new format doesn't exist
        const normalizedSettings = {
          offshore: {
            country: bom.locationSettings.offshore?.country || '',
            wagesPerHour: bom.locationSettings.offshore?.wagesPerHour || 35,
            workingHoursPerDay: bom.locationSettings.offshore?.workingHoursPerDay || ''
          },
          onsite: {
            country: bom.locationSettings.onsite?.country || '',
            wagesPerHour: bom.locationSettings.onsite?.wagesPerHour || 150,
            workingHoursPerDay: bom.locationSettings.onsite?.workingHoursPerDay || ''
          }
        };
        setConsultingLocationSettings(normalizedSettings);
      }
      
      // Load BAU location settings - prioritize new format over old
      if (bom.bauLocationSettings) {
        // Use new format (bau_location_settings column)
        setBauLocationSettings({
          offshore: {
            country: bom.bauLocationSettings.offshore?.country || '',
            wagesPerHour: bom.bauLocationSettings.offshore?.wagesPerHour || 35,
            workingHoursPerDay: bom.bauLocationSettings.offshore?.workingHoursPerDay || ''
          },
          onsite: {
            country: bom.bauLocationSettings.onsite?.country || '',
            wagesPerHour: bom.bauLocationSettings.onsite?.wagesPerHour || 150,
            workingHoursPerDay: bom.bauLocationSettings.onsite?.workingHoursPerDay || ''
          }
        });
      } else if (bom.locationSettings) {
        // Fallback to old format ONLY if new format doesn't exist
        const normalizedSettings = {
          offshore: {
            country: bom.locationSettings.offshore?.country || '',
            wagesPerHour: bom.locationSettings.offshore?.wagesPerHour || 35,
            workingHoursPerDay: bom.locationSettings.offshore?.workingHoursPerDay || ''
          },
          onsite: {
            country: bom.locationSettings.onsite?.country || '',
            wagesPerHour: bom.locationSettings.onsite?.wagesPerHour || 150,
            workingHoursPerDay: bom.locationSettings.onsite?.workingHoursPerDay || ''
          }
        };
        setBauLocationSettings(normalizedSettings);
      }
      if (bom.manuallyOverriddenItems) {
        setManuallyOverriddenItems(new Set(bom.manuallyOverriddenItems));
      }
      if (bom.manuallyOverriddenWages) {
        setManuallyOverriddenWages(new Set(bom.manuallyOverriddenWages));
      }
    }
  }, [bom]);

  // Auto-apply configuration whenever config changes - but only if items don't exist yet
  // AND we're not loading from a database BOM that already has items
  useEffect(() => {
    if (bom && consultingItems.length === 0 && bauItems.length === 0 && licenseItems.length === 0) { 
      // Check if BOM has existing items in database - if so, don't auto-generate
      const allItems = bom.items || [];
      const hasExistingItems = allItems.some((item: any) => 
        item.id?.startsWith('consulting-') || 
        item.id?.startsWith('bau-') || 
        item.id?.startsWith('license-')
      );
      
      if (!hasExistingItems) {
        // Only auto-generate when no items exist yet (first time loading)
        generateItemsFromConfig();
      }
    }
  }, [config, bom]);

  // Track which items have been manually overridden (countries and wages)
  const [manuallyOverriddenItems, setManuallyOverriddenItems] = useState<Set<string>>(new Set());
  const [manuallyOverriddenWages, setManuallyOverriddenWages] = useState<Set<string>>(new Set());

  // Track when BOM data is fully loaded (including manual overrides)
  const [isBomFullyLoaded, setIsBomFullyLoaded] = useState(false);
  
  useEffect(() => {
    if (bom && bom.manuallyOverriddenItems !== undefined && bom.manuallyOverriddenWages !== undefined) {
      // BOM is fully loaded when both bom exists and all manual overrides are processed
      setIsBomFullyLoaded(true);
    } else {
      setIsBomFullyLoaded(false);
    }
  }, [bom]);

  // Initial population when BOM loads - only fill empty countries and wages, preserve database values and manual overrides
  useEffect(() => {
    if (isBomFullyLoaded && consultingLocationSettings && (consultingLocationSettings.offshore.country || consultingLocationSettings.onsite.country)) {
      // Only populate items that have location but no country AND aren't manually overridden
      setConsultingItems(items => {
        return items.map(item => {
          const shouldUpdate = item.location && !item.country && !manuallyOverriddenItems.has(item.id);
          if (shouldUpdate) {
            const newItem = { ...item };
            if (item.location === 'Offshore' && consultingLocationSettings.offshore.country) {
              newItem.country = consultingLocationSettings.offshore.country;
            } else if (item.location === 'Onsite' && consultingLocationSettings.onsite.country) {
              newItem.country = consultingLocationSettings.onsite.country;
            }
            return newItem;
          }
          return item; // Keep existing country values and manual overrides
        });
      });
      
      // Populate wages from global settings (similar to countries)
      setConsultingItems(items => items.map(item => {
        if (item.location && !item.wagesPerHour && !manuallyOverriddenWages.has(item.id)) {
          const newItem = { ...item };
          if (item.location === 'Offshore' && consultingLocationSettings.offshore.wagesPerHour) {
            newItem.wagesPerHour = consultingLocationSettings.offshore.wagesPerHour;
          } else if (item.location === 'Onsite' && consultingLocationSettings.onsite.wagesPerHour) {
            newItem.wagesPerHour = consultingLocationSettings.onsite.wagesPerHour;
          }
          return newItem;
        }
        return item; // Keep existing wage values and manual overrides
      }));
      
      setBauItems(items => items.map(item => {
        if (item.location && !item.country && !manuallyOverriddenItems.has(item.id)) {
          const newItem = { ...item };
          if (item.location === 'Offshore' && bauLocationSettings.offshore.country) {
            newItem.country = bauLocationSettings.offshore.country;
          } else if (item.location === 'Onsite' && bauLocationSettings.onsite.country) {
            newItem.country = bauLocationSettings.onsite.country;
          }
          return newItem;
        }
        return item; // Keep existing country values and manual overrides
      }));
      
      setBauItems(items => items.map(item => {
        if (item.location && !item.wagesPerHour && !manuallyOverriddenWages.has(item.id)) {
          const newItem = { ...item };
          if (item.location === 'Offshore' && bauLocationSettings.offshore.wagesPerHour) {
            newItem.wagesPerHour = bauLocationSettings.offshore.wagesPerHour;
          } else if (item.location === 'Onsite' && bauLocationSettings.onsite.wagesPerHour) {
            newItem.wagesPerHour = bauLocationSettings.onsite.wagesPerHour;
          }
          return newItem;
        }
        return item; // Keep existing wage values and manual overrides
      }));
    }
  }, [isBomFullyLoaded, consultingLocationSettings, bauLocationSettings, manuallyOverriddenItems, manuallyOverriddenWages]); // Wait for BOM to be fully loaded


  const updateBomMutation = useMutation({
    mutationFn: async ({ bomData, asNewVersion, shouldRedirect = false }: { bomData: any; asNewVersion: boolean; shouldRedirect?: boolean }) => {
      if (asNewVersion) {
        // Create new version
        const nextVersion = getNextVersion(bom.version);
        return apiRequest("POST", "/api/boms", {
          ...bomData,
          dealId,
          version: nextVersion,
          ownerId: bom.ownerId,
          projectId: bom.projectId
        });
      } else {
        // Update current version
        return apiRequest("PUT", `/api/boms/${bomId}`, bomData);
      }
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/boms"] });
      queryClient.invalidateQueries({ queryKey: ["/api/deals", dealId, "boms"] });
      toast({
        title: "Success",
        description: "BOM saved successfully",
      });
      // Only redirect if explicitly requested
      if (variables.shouldRedirect) {
        onBack();
      }
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save BOM",
        variant: "destructive",
      });
    },
  });

  const getNextVersion = (currentVersion: string) => {
    const parts = currentVersion.split('.');
    const major = parseInt(parts[0]) || 1;
    const minor = parseInt(parts[1]) || 0;
    return `${major}.${minor + 1}`;
  };

  const addOverallItem = () => {
    const newItem = {
      id: `overall-${Date.now()}`,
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

  const addConsultingItem = () => {
    const newItem = {
      id: `consulting-${Date.now()}`,
      category: 'Consulting, Governance and Implementation',
      item: '',
      description: '',
      quantity: 1,
      wagesPerHour: 75,
      workingHoursPerDay: '',
      workingDaysPerWeek: 5,
      totalCost: 0,
      vendor: '',
      notes: '',
      duration: 12,
      durationUnit: 'Weeks',
      location: '',
      country: ''
    };
    setConsultingItems([...consultingItems, newItem]);
  };

  const addBauItem = () => {
    const newItem = {
      id: `bau-${Date.now()}`,
      category: 'BAU',
      item: '',
      description: '',
      quantity: 1,
      wagesPerHour: 75,
      workingHoursPerDay: '',
      workingDaysPerWeek: 5,
      totalCost: 0,
      vendor: '',
      notes: '',
      duration: 12,
      durationUnit: 'Months',
      location: '',
      country: ''
    };
    setBauItems([...bauItems, newItem]);
  };

  const addLicenseItem = () => {
    const newItem = {
      id: `license-${Date.now()}`,
      category: 'License Cost',
      item: '',
      description: '',
      quantity: 1,
      unitCost: 0,
      totalCost: 0,
      notes: '',
      duration: 12,
      durationUnit: 'Months',
      isOneTime: false
    };
    setLicenseItems([...licenseItems, newItem]);
  };

  // Apply Nexthink Configuration to populate BOM items
  const applyNexthinkConfiguration = () => {
    // Update License items based on configuration
    setLicenseItems(prevItems => {
      const updatedItems = [...prevItems];
      
      // Update the first 7 license items with Nexthink configuration data
      const nexthinkItems = [
        {
          category: nexthinkConfig.workplaceExperienceLabel,
          item: nexthinkConfig.workplaceExperienceLabel,
          quantity: nexthinkConfig.workplaceExperienceVolume,
          unitCost: nexthinkConfig.workplaceExperienceUnitPrice,
          notes: 'Nexthink Base Bundle'
        },
        {
          category: nexthinkConfig.employeeEngagementLabel,
          item: nexthinkConfig.employeeEngagementLabel,
          quantity: nexthinkConfig.employeeEngagementVolume,
          unitCost: nexthinkConfig.employeeEngagementUnitPrice,
          notes: 'Included in base bundle'
        },
        {
          category: nexthinkConfig.endpointAmplifyLabel,
          item: nexthinkConfig.endpointAmplifyLabel,
          quantity: nexthinkConfig.endpointAmplifyVolume,
          unitCost: nexthinkConfig.endpointAmplifyUnitPrice,
          notes: 'Included in base bundle'
        },
        {
          category: nexthinkConfig.endpointExperienceCentralLabel,
          item: nexthinkConfig.endpointExperienceCentralLabel,
          quantity: nexthinkConfig.endpointExperienceCentralVolume,
          unitCost: nexthinkConfig.endpointExperienceCentralUnitPrice,
          notes: 'Add-on product'
        },
        {
          category: nexthinkConfig.collaborationExperienceLabel,
          item: nexthinkConfig.collaborationExperienceLabel,
          quantity: nexthinkConfig.collaborationExperienceVolume,
          unitCost: nexthinkConfig.collaborationExperienceUnitPrice,
          notes: 'Add-on product'
        },
        {
          category: nexthinkConfig.applicationExperienceLabel,
          item: nexthinkConfig.applicationExperienceLabel,
          quantity: nexthinkConfig.applicationExperienceVolume,
          unitCost: nexthinkConfig.applicationExperienceUnitPrice,
          notes: 'Add-on product'
        },
        {
          category: nexthinkConfig.flowLabel,
          item: nexthinkConfig.flowLabel,
          quantity: nexthinkConfig.flowVolume,
          unitCost: nexthinkConfig.flowUnitPrice,
          notes: 'Add-on product'
        }
      ];
      
      nexthinkItems.forEach((nexthinkItem, index) => {
        if (updatedItems.length > index) {
          updatedItems[index] = {
            ...updatedItems[index],
            ...nexthinkItem,
            durationUnit: 'Years',
            duration: 1,
            vendor: 'Nexthink',
            isOneTime: false,
            totalCost: (nexthinkItem.quantity || 1) * (nexthinkItem.unitCost || 0)
          };
        } else {
          updatedItems.push({
            id: `license-nexthink-${index}-${Date.now()}`,
            ...nexthinkItem,
            durationUnit: 'Years',
            duration: 1,
            vendor: 'Nexthink',
            isOneTime: false,
            totalCost: (nexthinkItem.quantity || 1) * (nexthinkItem.unitCost || 0)
          });
        }
      });
      
      return updatedItems;
    });

    // Update existing Consulting items with location settings
    setConsultingItems(items => items.map(item => {
      const updatedItem = { ...item };
      
      // Apply offshore settings to offshore items
      if (item.location === 'Offshore') {
        if (consultingLocationSettings.offshore.country) {
          updatedItem.country = consultingLocationSettings.offshore.country;
        }
        updatedItem.wagesPerHour = consultingLocationSettings.offshore.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(consultingLocationSettings.offshore.workingHoursPerDay) || 0;
      }
      
      // Apply onsite settings to onsite items
      if (item.location === 'Onsite') {
        if (consultingLocationSettings.onsite.country) {
          updatedItem.country = consultingLocationSettings.onsite.country;
        }
        updatedItem.wagesPerHour = consultingLocationSettings.onsite.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(consultingLocationSettings.onsite.workingHoursPerDay) || 0;
      }
      
      return updatedItem;
    }));

    // Update existing BAU items with location settings
    setBauItems(items => items.map(item => {
      const updatedItem = { ...item };
      
      // Apply offshore settings to offshore items
      if (item.location === 'Offshore') {
        if (bauLocationSettings.offshore.country) {
          updatedItem.country = bauLocationSettings.offshore.country;
        }
        updatedItem.wagesPerHour = bauLocationSettings.offshore.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(bauLocationSettings.offshore.workingHoursPerDay) || 0;
      }
      
      // Apply onsite settings to onsite items
      if (item.location === 'Onsite') {
        if (bauLocationSettings.onsite.country) {
          updatedItem.country = bauLocationSettings.onsite.country;
        }
        updatedItem.wagesPerHour = bauLocationSettings.onsite.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(bauLocationSettings.onsite.workingHoursPerDay) || 0;
      }
      
      return updatedItem;
    }));

    // Configuration applied - save manually to persist changes
    toast({
      title: "Configuration Applied",
      description: "Working hours updated in BOM items. Click Save to persist changes.",
    });
  };

  // Apply TDx Configuration to update existing BOM items
  const applyTDxConfiguration = () => {
    // Force React to flush pending state updates before proceeding
    setTimeout(() => {
      applyConfigurationWithCurrentState();
    }, 0);
  };

  const applyConfigurationWithCurrentState = () => {
    // Update existing Consulting items with location settings - FORCE UPDATE values
    setConsultingItems(items => items.map(item => {
      const updatedItem = { ...item };
      
      // Apply offshore settings to offshore items - FORCE UPDATE even if already has values
      if (item.location === 'Offshore') {
        if (consultingLocationSettings.offshore.country) {
          updatedItem.country = consultingLocationSettings.offshore.country;
        }
        updatedItem.wagesPerHour = consultingLocationSettings.offshore.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(consultingLocationSettings.offshore.workingHoursPerDay) || 0;
      }
      
      // Apply onsite settings to onsite items - FORCE UPDATE even if already has values
      if (item.location === 'Onsite') {
        if (consultingLocationSettings.onsite.country) {
          updatedItem.country = consultingLocationSettings.onsite.country;
        }
        updatedItem.wagesPerHour = consultingLocationSettings.onsite.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(consultingLocationSettings.onsite.workingHoursPerDay) || 0;
      }
      
      return updatedItem;
    }));

    // Update existing BAU items with location settings - FORCE UPDATE values
    setBauItems(items => items.map(item => {
      const updatedItem = { ...item };
      
      // Apply offshore settings to offshore items - FORCE UPDATE even if already has values
      if (item.location === 'Offshore') {
        if (bauLocationSettings.offshore.country) {
          updatedItem.country = bauLocationSettings.offshore.country;
        }
        updatedItem.wagesPerHour = bauLocationSettings.offshore.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(bauLocationSettings.offshore.workingHoursPerDay) || 0; // Fixed bug: was using consultingLocationSettings
      }
      
      // Apply onsite settings to onsite items - FORCE UPDATE even if already has values
      if (item.location === 'Onsite') {
        if (bauLocationSettings.onsite.country) {
          updatedItem.country = bauLocationSettings.onsite.country;
        }
        updatedItem.wagesPerHour = bauLocationSettings.onsite.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(bauLocationSettings.onsite.workingHoursPerDay) || 0;
      }
      
      return updatedItem;
    }));

    // Capture the updated arrays from the state setters above
    const updatedConsultingItems = consultingItems.map(item => {
      const updatedItem = { ...item };
      
      if (item.location === 'Offshore') {
        if (consultingLocationSettings.offshore.country) {
          updatedItem.country = consultingLocationSettings.offshore.country;
        }
        updatedItem.wagesPerHour = consultingLocationSettings.offshore.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(consultingLocationSettings.offshore.workingHoursPerDay) || 0;
      }
      
      if (item.location === 'Onsite') {
        if (consultingLocationSettings.onsite.country) {
          updatedItem.country = consultingLocationSettings.onsite.country;
        }
        updatedItem.wagesPerHour = consultingLocationSettings.onsite.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(consultingLocationSettings.onsite.workingHoursPerDay) || 0;
      }
      
      return updatedItem;
    });

    const updatedBauItems = bauItems.map(item => {
      const updatedItem = { ...item };
      
      if (item.location === 'Offshore') {
        if (bauLocationSettings.offshore.country) {
          updatedItem.country = bauLocationSettings.offshore.country;
        }
        updatedItem.wagesPerHour = bauLocationSettings.offshore.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(bauLocationSettings.offshore.workingHoursPerDay) || 0;
      }
      
      if (item.location === 'Onsite') {
        if (bauLocationSettings.onsite.country) {
          updatedItem.country = bauLocationSettings.onsite.country;
        }
        updatedItem.wagesPerHour = bauLocationSettings.onsite.wagesPerHour;
        updatedItem.workingHoursPerDay = Number(bauLocationSettings.onsite.workingHoursPerDay) || 0;
      }
      
      return updatedItem;
    });

    // Update existing License items with current configuration - FORCE UPDATE values
    const updatedLicenseItems = licenseItems.map(item => {
      const updatedItem = { ...item };
      
      // Update License Unit Cost items
      if (item.category === 'License Unit Cost' || item.item?.includes('License Unit Cost')) {
        updatedItem.quantity = config.licenseDeviceCount;
        updatedItem.unitCost = config.licenseUnitCost;
        updatedItem.totalCost = config.licenseDeviceCount * config.licenseUnitCost;
      }
      
      // Update AI License Unit Cost items
      if (item.category === 'AI License Unit Cost' || item.item?.includes('AI License Unit Cost')) {
        updatedItem.quantity = config.aiLicenseDeviceCount;
        updatedItem.unitCost = config.aiLicenseUnitCost;
        updatedItem.totalCost = config.aiLicenseDeviceCount * config.aiLicenseUnitCost;
      }
      
      // Update Assist Module Pack items
      if (item.category === 'Assist Module Pack' || item.item?.includes('Assist Module Pack')) {
        updatedItem.quantity = config.assistModuleQuantity;
        updatedItem.unitCost = config.assistModuleUnitCost;
        updatedItem.totalCost = config.assistModuleQuantity * config.assistModuleUnitCost;
      }
      
      return updatedItem;
    });

    // Apply updated license items to state
    setLicenseItems(updatedLicenseItems);
    
    // Save immediately with the ACTUAL updated values INCLUDING current config settings
    const bomData = {
      id: bomId,
      name: bomName,
      description: bomDescription,
      items: [...updatedConsultingItems, ...updatedBauItems, ...updatedLicenseItems, ...bomItems],
      consultingItems: updatedConsultingItems,
      bauItems: updatedBauItems,  
      licenseItems: updatedLicenseItems,
      config,
      selectedSolution,
      nexthinkConfig,
      currency: selectedCurrency,
      // Use current configuration settings (not old React state)
      consultingLocationSettings: {
        offshore: {
          country: consultingLocationSettings.offshore.country,
          wagesPerHour: consultingLocationSettings.offshore.wagesPerHour,
          workingHoursPerDay: consultingLocationSettings.offshore.workingHoursPerDay
        },
        onsite: {
          country: consultingLocationSettings.onsite.country,
          wagesPerHour: consultingLocationSettings.onsite.wagesPerHour,
          workingHoursPerDay: consultingLocationSettings.onsite.workingHoursPerDay
        }
      },
      bauLocationSettings: {
        offshore: {
          country: bauLocationSettings.offshore.country,
          wagesPerHour: bauLocationSettings.offshore.wagesPerHour,
          workingHoursPerDay: bauLocationSettings.offshore.workingHoursPerDay
        },
        onsite: {
          country: bauLocationSettings.onsite.country,
          wagesPerHour: bauLocationSettings.onsite.wagesPerHour,
          workingHoursPerDay: bauLocationSettings.onsite.workingHoursPerDay
        }
      },
      manuallyOverriddenItems: Array.from(manuallyOverriddenItems),
      manuallyOverriddenWages: Array.from(manuallyOverriddenWages)
    };
    
    // Save to database with updated items and configuration
    updateBomMutation.mutate({ bomData, asNewVersion: false }, {
      onSuccess: () => {
        toast({
          title: "Configuration Applied & Saved",
          description: "Working hours configuration has been applied and saved successfully!",
        });
      }
    });
  };

  const updateOverallItem = (id: string, field: string, value: any) => {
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

  const updateConsultingItem = (id: string, field: string, value: any) => {
    // Mark item as manually overridden if country is being changed
    if (field === 'country') {
      setManuallyOverriddenItems(prev => new Set(prev).add(id));
    }
    
    // Mark item as manually overridden if wage is being changed
    if (field === 'wagesPerHour') {
      setManuallyOverriddenWages(prev => new Set(prev).add(id));
    }
    
    setConsultingItems(items => items.map(item => {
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

  const deleteOverallItem = (id: string) => {
    setBomItems(items => items.filter(item => item.id !== id));
  };

  const deleteConsultingItem = (id: string) => {
    setConsultingItems(items => items.filter(item => item.id !== id));
  };

  const updateBauItem = (id: string, field: string, value: any) => {
    // Mark item as manually overridden if country is being changed
    if (field === 'country') {
      setManuallyOverriddenItems(prev => new Set(prev).add(id));
    }
    
    // Mark item as manually overridden if wage is being changed  
    if (field === 'wagesPerHour') {
      setManuallyOverriddenWages(prev => new Set(prev).add(id));
    }
    
    setBauItems(items => items.map(item => {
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

  const deleteBauItem = (id: string) => {
    setBauItems(items => items.filter(item => item.id !== id));
  };

  const updateLicenseItem = (id: string, field: string, value: any) => {
    setLicenseItems(items => items.map(item => {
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

  const deleteLicenseItem = (id: string) => {
    setLicenseItems(items => items.filter(item => item.id !== id));
  };

  // Calculate totals from detailed tabs for Overall BOM
  const consultingTotal = consultingItems.reduce((sum, item) => sum + ((item.wagesPerHour || 75) * (item.workingHoursPerDay || 0) * (item.workingDaysPerWeek || 5) * convertDurationToWeeks(item.duration || 12, item.durationUnit || 'Weeks') * (item.quantity || 1)), 0);
  const bauTotal = bauItems.reduce((sum, item) => sum + ((item.wagesPerHour || 75) * (item.workingHoursPerDay || 0) * (item.workingDaysPerWeek || 5) * convertDurationToWeeks(item.duration || 12, item.durationUnit || 'Weeks') * (item.quantity || 1)), 0);
  const licenseTotal = licenseItems.reduce((sum, item) => sum + (item.isOneTime ? (item.quantity || 1) * (item.unitCost || 0) : (item.quantity || 1) * (item.unitCost || 0) * convertDurationToYears(item.duration || 12, item.durationUnit || 'Months')), 0);

  // Auto-populate items based on configuration
  const generateItemsFromConfig = () => {
    // Calculate license total from config for Overall BOM summary
    const configLicenseTotal = (config.deviceCount * config.licenseUnitCost) + (config.deviceCount * config.aiLicenseUnitCost);
    
    // Overall BOM items - executive summary with all main categories
    const overallItems = [
      {
        id: 'overall-1',
        category: 'License Cost',
        item: 'Total from detailed breakdown',
        description: 'Total license costs',
        quantity: 1,
        unit: 'lump sum',
        unitCost: configLicenseTotal,
        totalCost: configLicenseTotal,
        vendor: '$',
        notes: 'See License cost tab for details'
      },
      {
        id: 'overall-2',
        category: 'Consulting, Governance and Implementation',
        item: 'Fixed / OneTime',
        description: 'Total from detailed breakdown',
        quantity: 1,
        unit: 'NA',
        unitCost: config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks * config.consultingResources,
        totalCost: config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks * config.consultingResources,
        vendor: '$',
        notes: 'See Consulting tab for details'
      },
      {
        id: 'overall-3',
        category: 'BAU',
        item: 'Resource/annum',
        description: 'Total from detailed breakdown',
        quantity: 1,
        unit: 'NA',
        unitCost: config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks * config.bauResources,
        totalCost: config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks * config.bauResources,
        vendor: '$',
        notes: 'See BAU tab for details'
      }
    ];

    // Detailed consulting breakdown - matching Excel structure
    const consultingDetails = [
      {
        id: 'consulting-1',
        category: 'Planning, Implementation and UAT',
        item: 'DW Architect',
        description: 'ITO - IMS - Workplace Engineering Track Consultant',
        quantity: 0.5,
        unit: 'FTE',
        unitCost: config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        totalCost: 0.5 * config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        vendor: 'G7-G10',
        notes: 'Planning and implementation phase',
        duration: config.consultingWeeks,
        durationUnit: 'Weeks',
        location: 'Offshore',
        country: bauLocationSettings.offshore.country,
        workingHoursPerDay: config.consultingPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.consultingPerDayHours * 5 * config.consultingWeeks
      },
      {
        id: 'consulting-2',
        category: 'Functional Testing',
        item: 'DW SME',
        description: 'ITO - IMS - Workplace Engineering Track Consultant',
        quantity: 1,
        unit: 'FTE',
        unitCost: config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        totalCost: 1 * config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        vendor: 'G7-G10',
        notes: 'Testing and validation phase',
        duration: config.consultingWeeks,
        durationUnit: 'Weeks',
        location: 'Offshore',
        country: bauLocationSettings.offshore.country,
        workingHoursPerDay: config.consultingPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.consultingPerDayHours * 5 * config.consultingWeeks
      },
      {
        id: 'consulting-3',
        category: 'Deployment',
        item: 'SCCM & APF SME',
        description: 'ITO - IMS - Workplace Engineering Track Consultant',
        quantity: 0.5,
        unit: 'FTE',
        unitCost: config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        totalCost: 0.5 * config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        vendor: 'G7-G10',
        notes: 'Deployment phase',
        duration: config.consultingWeeks,
        durationUnit: 'Weeks',
        location: 'Onsite',
        country: bauLocationSettings.onsite.country,
        workingHoursPerDay: config.consultingPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.consultingPerDayHours * 5 * config.consultingWeeks
      },
      {
        id: 'consulting-4',
        category: 'ITSM Integration',
        item: 'Service Now Developer/Architect (Optional)',
        description: 'ITO-IMS-ESMI Architect',
        quantity: 0.25,
        unit: 'FTE',
        unitCost: config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        totalCost: 0.25 * config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        vendor: 'G7-G10',
        notes: 'Optional ITSM integration',
        duration: config.consultingWeeks,
        durationUnit: 'Weeks',
        location: 'Offshore',
        country: bauLocationSettings.offshore.country,
        workingHoursPerDay: config.consultingPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.consultingPerDayHours * 5 * config.consultingWeeks
      },
      {
        id: 'consulting-5',
        category: 'Project Governance',
        item: 'Project Manager',
        description: 'ITO - IMS - Project Manager',
        quantity: 0.15,
        unit: 'FTE',
        unitCost: config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        totalCost: 0.15 * config.consultingHourlyRate * config.consultingPerDayHours * 5 * config.consultingWeeks,
        vendor: 'G7-G10',
        notes: 'Project management and governance',
        duration: config.consultingWeeks,
        durationUnit: 'Weeks',
        location: 'Onsite',
        country: bauLocationSettings.onsite.country,
        workingHoursPerDay: config.consultingPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.consultingPerDayHours * 5 * config.consultingWeeks
      }
    ];

    // Detailed BAU breakdown
    const bauDetails = [
      {
        id: 'bau-1',
        category: 'BAU Operations',
        item: 'DW Architect',
        description: 'ITO - IMS - Workplace Engineering Track Specialist',
        quantity: 0.25,
        unit: 'FTE',
        unitCost: config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        totalCost: 0.25 * config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        vendor: 'G7-G10',
        notes: 'Ongoing architecture support',
        duration: config.dealDuration,
        durationUnit: config.dealDurationUnit,
        location: 'Offshore',
        country: bauLocationSettings.offshore.country,
        workingHoursPerDay: config.bauPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.bauPerDayHours * 5 * config.bauWeeks
      },
      {
        id: 'bau-2',
        category: 'Monitoring & Support',
        item: 'DW SME',
        description: 'ITO - IMS - Workplace Engineering Track Specialist',
        quantity: 0.5,
        unit: 'FTE',
        unitCost: config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        totalCost: 0.5 * config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        vendor: 'G7-G10',
        notes: 'System monitoring and support',
        duration: config.dealDuration,
        durationUnit: config.dealDurationUnit,
        location: 'Offshore',
        country: bauLocationSettings.offshore.country,
        workingHoursPerDay: config.bauPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.bauPerDayHours * 5 * config.bauWeeks
      },
      {
        id: 'bau-3',
        category: 'Maintenance & Updates',
        item: 'SCCM & APF SME',
        description: 'ITO - IMS - Workplace Engineering Track Specialist',
        quantity: 0.2,
        unit: 'FTE',
        unitCost: config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        totalCost: 0.2 * config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        vendor: 'G7-G10',
        notes: 'Regular maintenance and updates',
        duration: config.dealDuration,
        durationUnit: config.dealDurationUnit,
        location: 'Onsite',
        country: bauLocationSettings.onsite.country,
        workingHoursPerDay: config.bauPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.bauPerDayHours * 5 * config.bauWeeks
      },
      {
        id: 'bau-4',
        category: 'Service Management',
        item: 'Service Now Administrator',
        description: 'ITO-IMS-ESMI Specialist',
        quantity: 0.1,
        unit: 'FTE',
        unitCost: config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        totalCost: 0.1 * config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        vendor: 'G7-G10',
        notes: 'ITSM service management',
        duration: config.dealDuration,
        durationUnit: config.dealDurationUnit,
        location: 'Offshore',
        country: bauLocationSettings.offshore.country,
        workingHoursPerDay: config.bauPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.bauPerDayHours * 5 * config.bauWeeks
      },
      {
        id: 'bau-5',
        category: 'Project Coordination',
        item: 'Project Coordinator',
        description: 'ITO - IMS - Project Coordination',
        quantity: 0.05,
        unit: 'FTE',
        unitCost: config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        totalCost: 0.05 * config.bauHourlyRate * config.bauPerDayHours * 5 * config.bauWeeks,
        vendor: 'G7-G10',
        notes: 'Ongoing project coordination',
        duration: config.dealDuration,
        durationUnit: config.dealDurationUnit,
        location: 'Onsite',
        country: bauLocationSettings.onsite.country,
        workingHoursPerDay: config.bauPerDayHours,
        workingDaysPerWeek: 5,
        totalWorkingHours: config.bauPerDayHours * 5 * config.bauWeeks
      }
    ];

    // Detailed License breakdown
    const licenseDetails = [
      {
        id: 'license-1',
        category: 'License Cost English',
        item: 'Per device/annum',
        description: '',
        quantity: config.deviceCount,
        unit: '$',
        unitCost: config.licenseUnitCost,
        totalCost: config.deviceCount * config.licenseUnitCost,
        vendor: '$',
        notes: 'No markup added'
      },
      {
        id: 'license-2',
        category: 'AI Intelligence Package (Optional)',
        item: 'Per device/annum',
        description: '',
        quantity: config.deviceCount,
        unit: '$',
        unitCost: config.aiLicenseUnitCost,
        totalCost: config.deviceCount * config.aiLicenseUnitCost,
        vendor: '$',
        notes: 'No markup added'
      },
      {
        id: 'license-3',
        category: 'Assist Module Pack English',
        item: '',
        description: '',
        quantity: 1,
        unit: '$',
        unitCost: 0,
        totalCost: 0,
        vendor: '$',
        notes: ''
      }
    ];

    setBomItems(overallItems);
    setConsultingItems(consultingDetails);
    setBauItems(bauDetails);
    setLicenseItems(licenseDetails);
  };

  const handleSave = (asNewVersion: boolean = false, shouldRedirect: boolean = false) => {
    // Combine all items for saving
    const allItems = [...bomItems, ...consultingItems, ...bauItems, ...licenseItems];
    const bomData = {
      name: bomName,
      description: bomDescription,
      items: allItems,
      totalItems: allItems.length,
      currency: selectedCurrency,
      consultingLocationSettings: consultingLocationSettings,
      bauLocationSettings: bauLocationSettings,
      manuallyOverriddenItems: Array.from(manuallyOverriddenItems),
      manuallyOverriddenWages: Array.from(manuallyOverriddenWages),
      // Save separate item arrays to preserve structure
      licenseItems: licenseItems,
      consultingItems: consultingItems,
      bauItems: bauItems,
      config: {
        ...config,
        selectedSolution,
        nexthinkConfig
      }
    };
    updateBomMutation.mutate({ bomData, asNewVersion, shouldRedirect });
  };

  // Export function for CSV, XLSX, and PDF
  const handleExport = (format: 'csv' | 'xlsx' | 'pdf') => {
    const allItems = [...bomItems, ...consultingItems, ...bauItems, ...licenseItems];
    
    // Prepare data for export
    const exportData = allItems.map(item => ({
      Category: item.category || '',
      Component: item.component || '',
      Description: item.description || '',
      Quantity: item.quantity || 0,
      'Unit Cost': item.unitCost ? `${selectedCurrency.symbol}${item.unitCost}` : '',
      'Total Cost': item.totalCost ? `${selectedCurrency.symbol}${item.totalCost}` : '',
      'Working Hours/Day': item.workingHoursPerDay || '',
      'Working Days/Week': item.workingDaysPerWeek || '',
      'Total Working Hours': item.totalWorkingHours || '',
      Duration: item.duration || '',
      'Duration Unit': item.durationUnit || '',
      'One-Time': item.isOneTime ? 'Yes' : 'No',
      Location: item.location || '',
      Country: item.country || '',
      'BOM Tab': item.bomType || ''
    }));

    const bomInfo = {
      'BOM Name': bomName,
      'Description': bomDescription,
      'Currency': `${selectedCurrency.symbol} ${selectedCurrency.code}`,
      'Total Items': allItems.length,
      'Export Date': new Date().toLocaleDateString()
    };

    if (format === 'csv') {
      exportToCSV(exportData, bomInfo);
    } else if (format === 'xlsx') {
      exportToXLSX(exportData, bomInfo);
    } else if (format === 'pdf') {
      exportToPDF(exportData, bomInfo);
    }
  };

  // CSV Export
  const exportToCSV = (data: any[], info: any) => {
    const csvContent = [
      // BOM Info
      `BOM Name,${info['BOM Name']}`,
      `Description,${info['Description']}`,
      `Currency,${info['Currency']}`,
      `Total Items,${info['Total Items']}`,
      `Export Date,${info['Export Date']}`,
      '', // Empty line
      // Headers
      Object.keys(data[0] || {}).join(','),
      // Data
      ...data.map(row => Object.values(row).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${bomName || 'BOM'}_export.csv`;
    link.click();
    toast({ title: "Export Complete", description: "BOM exported as CSV successfully!" });
  };

  // XLSX Export - Single sheet with 4 tables
  const exportToXLSX = (data: any[], info: any) => {
    const workbook = XLSX.utils.book_new();
    
    // Helper function to format items for export
    const formatItemsForExport = (items: any[]) => {
      return items.map(item => ({
        Category: item.category || '',
        Component: item.component || '',
        Description: item.description || '',
        Quantity: item.quantity || 0,
        'Unit Cost': item.unitCost || 0,
        'Total Cost': item.totalCost || 0,
        'Working Hours/Day': item.workingHoursPerDay || '',
        'Working Days/Week': item.workingDaysPerWeek || '',
        'Total Working Hours': item.totalWorkingHours || '',
        Duration: item.duration || '',
        'Duration Unit': item.durationUnit || '',
        'One-Time': item.isOneTime ? 'Yes' : 'No',
        Location: item.location || '',
        Country: item.country || ''
      }));
    };

    // Calculate totals for each section
    const calculateTotal = (items: any[]) => 
      items.reduce((sum, item) => sum + (item.totalCost || 0), 0);

    // Prepare data for each section
    const overallItems = [...bomItems, ...licenseItems, ...consultingItems, ...bauItems];
    const formattedOverall = formatItemsForExport(overallItems);
    const formattedLicense = formatItemsForExport(licenseItems);
    const formattedConsulting = formatItemsForExport(consultingItems);
    const formattedBAU = formatItemsForExport(bauItems);

    // Calculate totals
    const overallTotal = calculateTotal(overallItems);
    const licenseTotal = calculateTotal(licenseItems);
    const consultingTotal = calculateTotal(consultingItems);
    const bauTotal = calculateTotal(bauItems);

    // Create single sheet data array
    const sheetData: any[][] = [];
    
    // Add BOM Header Info
    sheetData.push([`BOM Name: ${bomName}`]);
    sheetData.push([`Description: ${bomDescription}`]);
    sheetData.push([`Currency: ${selectedCurrency.symbol} ${selectedCurrency.code}`]);
    sheetData.push([`Export Date: ${new Date().toLocaleDateString()}`]);
    sheetData.push([]); // Empty row
    
    // Add Overall BOM Table
    sheetData.push(['OVERALL BOM']);
    sheetData.push([]); // Empty row
    if (formattedOverall.length > 0) {
      // Headers
      sheetData.push(Object.keys(formattedOverall[0]));
      // Data rows
      formattedOverall.forEach(item => {
        sheetData.push(Object.values(item));
      });
      // Total row
      sheetData.push(['', '', '', '', '', `TOTAL: ${selectedCurrency.symbol}${overallTotal.toLocaleString()}`, '', '', '', '', '', '', '', '']);
    } else {
      sheetData.push(['No items in Overall BOM']);
    }
    sheetData.push([]); // Empty row

    // Add License Table
    sheetData.push(['LICENSE']);
    sheetData.push([]); // Empty row
    if (formattedLicense.length > 0) {
      // Headers
      sheetData.push(Object.keys(formattedLicense[0]));
      // Data rows
      formattedLicense.forEach(item => {
        sheetData.push(Object.values(item));
      });
      // Total row
      sheetData.push(['', '', '', '', '', `TOTAL: ${selectedCurrency.symbol}${licenseTotal.toLocaleString()}`, '', '', '', '', '', '', '', '']);
    } else {
      sheetData.push(['No license items']);
    }
    sheetData.push([]); // Empty row

    // Add Consulting Table
    sheetData.push(['CONSULTING']);
    sheetData.push([]); // Empty row
    if (formattedConsulting.length > 0) {
      // Headers
      sheetData.push(Object.keys(formattedConsulting[0]));
      // Data rows
      formattedConsulting.forEach(item => {
        sheetData.push(Object.values(item));
      });
      // Total row
      sheetData.push(['', '', '', '', '', `TOTAL: ${selectedCurrency.symbol}${consultingTotal.toLocaleString()}`, '', '', '', '', '', '', '', '']);
    } else {
      sheetData.push(['No consulting items']);
    }
    sheetData.push([]); // Empty row

    // Add BAU Table
    sheetData.push(['BAU (Business As Usual)']);
    sheetData.push([]); // Empty row
    if (formattedBAU.length > 0) {
      // Headers
      sheetData.push(Object.keys(formattedBAU[0]));
      // Data rows
      formattedBAU.forEach(item => {
        sheetData.push(Object.values(item));
      });
      // Total row
      sheetData.push(['', '', '', '', '', `TOTAL: ${selectedCurrency.symbol}${bauTotal.toLocaleString()}`, '', '', '', '', '', '', '', '']);
    } else {
      sheetData.push(['No BAU items']);
    }

    // Create worksheet from array of arrays
    const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
    
    // Add the worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'BOM Export');
    
    // Export the file
    XLSX.writeFile(workbook, `${bomName || 'BOM'}_export.xlsx`);
    toast({ title: "Export Complete", description: "BOM exported as single-sheet XLSX with 4 tables successfully!" });
  };

  // PDF Export
  const exportToPDF = (data: any[], info: any) => {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text('Bill of Materials (BOM) Export', 20, 20);
    
    // Add BOM info
    doc.setFontSize(12);
    let y = 40;
    Object.entries(info).forEach(([key, value]) => {
      doc.text(`${key}: ${value}`, 20, y);
      y += 8;
    });
    
    // Add table
    const tableData = data.map(item => Object.values(item));
    const headers = Object.keys(data[0] || {});
    
    (doc as any).autoTable({
      head: [headers],
      body: tableData,
      startY: y + 10,
      theme: 'grid',
      styles: { fontSize: 8 },
      headStyles: { fillColor: [41, 128, 185] }
    });
    
    doc.save(`${bomName || 'BOM'}_export.pdf`);
    toast({ title: "Export Complete", description: "BOM exported as PDF successfully!" });
  };

  // Save as Template function
  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      toast({ 
        title: "Template Name Required", 
        description: "Please enter a name for your template.",
        variant: "destructive" 
      });
      return;
    }

    try {
      // Get all current BOM items
      const allItems = [...bomItems, ...consultingItems, ...bauItems, ...licenseItems];
      
      // Create template object
      const template = {
        id: `user-template-${Date.now()}`,
        name: templateName,
        description: templateDescription,
        category: selectedSolution || "Custom",
        product: selectedSolution,
        tags: ["user-created", selectedSolution?.toLowerCase()].filter(Boolean),
        items: allItems.map(item => ({
          category: item.category || item.item || '',
          item: item.item || item.description || item.category || '',
          description: item.description || '',
          quantity: item.quantity || 1,
          unit: item.unit || 'each',
          unitCost: item.unitCost || item.wagesPerHour || 0,
          totalCost: item.totalCost || ((item.wagesPerHour || 0) * (item.workingHoursPerDay || 0) * (item.workingDaysPerWeek || 0) * convertDurationToWeeks(item.duration || 0, item.durationUnit || 'Weeks') * (item.quantity || 1)) || 0,
          vendor: 'Hexaware',
          notes: item.notes || ''
        })),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Get existing user templates from localStorage
      const existingTemplates = JSON.parse(localStorage.getItem('userBomTemplates') || '[]');
      
      // Add new template
      const updatedTemplates = [...existingTemplates, template];
      
      // Save to localStorage
      localStorage.setItem('userBomTemplates', JSON.stringify(updatedTemplates));

      // Reset dialog state
      setShowSaveTemplateDialog(false);
      setTemplateName("");
      setTemplateDescription("");

      toast({
        title: "Template Saved Successfully!",
        description: `"${templateName}" has been saved to your templates collection.`,
      });

    } catch (error) {
      console.error('Error saving template:', error);
      toast({
        title: "Save Failed",
        description: "Failed to save template. Please try again.",
        variant: "destructive"
      });
    }
  };

  if (!bom) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} data-testid="button-back">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Deal
              </Button>
              <div className="flex items-center gap-2">
                <Package className="w-6 h-6 text-primary" />
                <div>
                  <h1 className="text-xl font-semibold">Edit BOM: {bom.name}</h1>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Badge variant="outline">v{bom.version}</Badge>
                    <span>{bom.status}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-3">
              {/* First Row: Currency and Save Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Label htmlFor="currency-select" className="text-sm font-medium whitespace-nowrap">Currency:</Label>
                  <Select value={selectedCurrency.code} onValueChange={(value) => {
                    const currency = CURRENCIES.find(c => c.code === value);
                    if (currency) setSelectedCurrency(currency);
                  }}>
                    <SelectTrigger id="currency-select" className="w-32">
                      <SelectValue>{selectedCurrency.symbol} {selectedCurrency.code}</SelectValue>
                    </SelectTrigger>
                    <SelectContent className="max-h-64 overflow-y-auto">
                      {CURRENCIES.map((currency) => (
                        <SelectItem key={currency.code} value={currency.code}>
                          {currency.symbol} {currency.code} - {currency.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => handleSave(false, false)}
                  disabled={updateBomMutation.isPending}
                  data-testid="button-save"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
                
                <Button 
                  variant="outline" 
                  onClick={() => setShowSaveTemplateDialog(true)}
                  data-testid="button-save-template"
                >
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save as Template
                </Button>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      disabled={updateBomMutation.isPending}
                      data-testid="button-export"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => handleExport('csv')} data-testid="export-csv">
                      <FileText className="w-4 h-4 mr-2" />
                      Export as CSV
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleExport('xlsx')} data-testid="export-xlsx">
                      <FileSpreadsheet className="w-4 h-4 mr-2" />
                      Export as XLSX
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleExport('pdf')} data-testid="export-pdf">
                      <FileType className="w-4 h-4 mr-2" />
                      Export as PDF
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          {/* BOM Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>BOM Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="bom-name">BOM Name</Label>
                <Input
                  id="bom-name"
                  value={bomName}
                  onChange={(e) => setBomName(e.target.value)}
                  placeholder="Enter BOM name"
                  className="mt-1"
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
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>

          {/* Configuration Section */}
          <Card>
            <CardHeader>
              <CardTitle>Solution Configuration</CardTitle>
              <div className="mt-4">
                <Label>Select Solution</Label>
                <Select value={selectedSolution} onValueChange={setSelectedSolution}>
                  <SelectTrigger className="w-full mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Systrack">Systrack</SelectItem>
                    <SelectItem value="Nexthink">Nexthink</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              {(selectedSolution === 'Systrack' || selectedSolution === '') && (
                <Tabs defaultValue="license" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="license">License</TabsTrigger>
                  <TabsTrigger value="consulting">Consulting</TabsTrigger>
                  <TabsTrigger value="bau">BAU</TabsTrigger>
                </TabsList>

                <TabsContent value="license" className="mt-6">
                  {/* Global Total Devices Input for Systrack */}
                  <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-green-900 dark:text-green-100">Global Device Settings</h3>
                      <Button
                        onClick={() => {
                          const totalDevices = config.totalDevices;
                          setConfig(prev => ({
                            ...prev,
                            licenseDeviceCount: totalDevices,
                            aiLicenseDeviceCount: totalDevices
                          }));
                        }}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        data-testid="button-apply-to-all-systrack-skus"
                      >
                        Apply to All SKUs
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Label className="text-green-800 dark:text-green-200 font-medium">Total Devices</Label>
                        <Input
                          type="number"
                          value={config.totalDevices}
                          onChange={(e) => {
                            setConfig(prev => ({
                              ...prev,
                              totalDevices: parseInt(e.target.value) || 0
                            }));
                          }}
                          className="mt-1"
                          placeholder="Enter total device count for all SKUs"
                          data-testid="input-systrack-total-devices"
                        />
                        <p className="text-xs text-green-600 dark:text-green-300 mt-1">
                          Click "Apply to All SKUs" to set this value across all Systrack license items
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <Input
                          value={config.licenseLabel}
                          onChange={(e) => setConfig({...config, licenseLabel: e.target.value})}
                          placeholder="License Unit Cost"
                          className="text-sm font-medium mb-3"
                        />
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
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
                            <label className="text-xs text-muted-foreground">Device Count</label>
                            <Input
                              type="number"
                              value={config.licenseDeviceCount}
                              onChange={(e) => setConfig({...config, licenseDeviceCount: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Total: {formatCurrency(config.licenseDeviceCount * config.licenseUnitCost)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <Input
                          value={config.aiLicenseLabel}
                          onChange={(e) => setConfig({...config, aiLicenseLabel: e.target.value})}
                          placeholder="AI License Unit Cost"
                          className="text-sm font-medium mb-3"
                        />
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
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
                            <label className="text-xs text-muted-foreground">Device Count</label>
                            <Input
                              type="number"
                              value={config.aiLicenseDeviceCount}
                              onChange={(e) => setConfig({...config, aiLicenseDeviceCount: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Total: {formatCurrency(config.aiLicenseDeviceCount * config.aiLicenseUnitCost)}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <Input
                          value={config.assistModuleLabel}
                          onChange={(e) => setConfig({...config, assistModuleLabel: e.target.value})}
                          placeholder="Assist Module Pack"
                          className="text-sm font-medium mb-3"
                        />
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
                            <Input
                              id="assist-module-cost"
                              type="number"
                              step="0.01"
                              value={config.assistModuleUnitCost}
                              onChange={(e) => setConfig({...config, assistModuleUnitCost: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">Quantity</label>
                            <Input
                              type="number"
                              value={config.assistModuleQuantity}
                              onChange={(e) => setConfig({...config, assistModuleQuantity: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Total: {formatCurrency(config.assistModuleQuantity * config.assistModuleUnitCost)}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-blue-50 rounded border">
                    <p className="text-sm text-blue-800">
                      <strong>Preview:</strong> License: {formatCurrency(config.licenseDeviceCount * config.licenseUnitCost)} | 
                      AI: {formatCurrency(config.aiLicenseDeviceCount * config.aiLicenseUnitCost)} |
                      Assist: {formatCurrency(config.assistModuleQuantity * config.assistModuleUnitCost)}
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="consulting" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Offshore Settings for Consulting */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-medium mb-4 text-blue-800">Offshore Configuration</h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Country</Label>
                          <Select value={consultingLocationSettings.offshore.country} onValueChange={(value) => {
                            setConsultingLocationSettings({
                              ...consultingLocationSettings,
                              offshore: { ...consultingLocationSettings.offshore, country: value }
                            });
                          }}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-64 overflow-y-auto">
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Hourly Rate ({selectedCurrency.symbol})</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={consultingLocationSettings.offshore.wagesPerHour}
                            onChange={(e) => setConsultingLocationSettings({
                              ...consultingLocationSettings,
                              offshore: { ...consultingLocationSettings.offshore, wagesPerHour: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder="35"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Working Hours/Day</Label>
                          <Input
                            type="number"
                            step="0.5"
                            value={consultingLocationSettings.offshore.workingHoursPerDay}
                            onChange={(e) => setConsultingLocationSettings({
                              ...consultingLocationSettings,
                              offshore: { ...consultingLocationSettings.offshore, workingHoursPerDay: e.target.value }
                            })}
                            className="mt-1"
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>

                    {/* Onsite Settings for Consulting */}
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-medium mb-4 text-green-800">Onsite Configuration</h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-green-700">Country</Label>
                          <Select value={consultingLocationSettings.onsite.country} onValueChange={(value) => {
                            setConsultingLocationSettings({
                              ...consultingLocationSettings,
                              onsite: { ...consultingLocationSettings.onsite, country: value }
                            });
                          }}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-64 overflow-y-auto">
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-green-700">Hourly Rate ({selectedCurrency.symbol})</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={consultingLocationSettings.onsite.wagesPerHour}
                            onChange={(e) => setConsultingLocationSettings({
                              ...consultingLocationSettings,
                              onsite: { ...consultingLocationSettings.onsite, wagesPerHour: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder="150"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-green-700">Working Hours/Day</Label>
                          <Input
                            type="number"
                            step="0.5"
                            value={consultingLocationSettings.onsite.workingHoursPerDay}
                            onChange={(e) => setConsultingLocationSettings({
                              ...consultingLocationSettings,
                              onsite: { ...consultingLocationSettings.onsite, workingHoursPerDay: e.target.value }
                            })}
                            className="mt-1"
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="bau" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Offshore Settings for BAU */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-medium mb-4 text-blue-800">Offshore Configuration</h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Country</Label>
                          <Select value={bauLocationSettings.offshore.country} onValueChange={(value) => {
                            setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, country: value }
                            });
                          }}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-64 overflow-y-auto">
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Hourly Rate ({selectedCurrency.symbol})</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={bauLocationSettings.offshore.wagesPerHour}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, wagesPerHour: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder="35"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Working Hours/Day</Label>
                          <Input
                            type="number"
                            step="0.5"
                            value={bauLocationSettings.offshore.workingHoursPerDay}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, workingHoursPerDay: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>

                    {/* Onsite Settings for BAU */}
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-medium mb-4 text-green-800">Onsite Configuration</h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-green-700">Country</Label>
                          <Select value={bauLocationSettings.onsite.country} onValueChange={(value) => {
                            setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, country: value }
                            });
                          }}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-64 overflow-y-auto">
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-green-700">Hourly Rate ({selectedCurrency.symbol})</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={bauLocationSettings.onsite.wagesPerHour}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, wagesPerHour: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder="150"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-green-700">Working Hours/Day</Label>
                          <Input
                            type="number"
                            step="0.5"
                            value={bauLocationSettings.onsite.workingHoursPerDay}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, workingHoursPerDay: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <div className="flex justify-center pt-6 border-t mt-6">
                  <Button 
                    onClick={applyTDxConfiguration} 
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    data-testid="button-apply-configuration"
                  >
                    Apply Configuration to BOM
                  </Button>
                </div>
              </Tabs>
              )}
              
              {selectedSolution === 'Nexthink' && (
                <Tabs defaultValue="license" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="license">License</TabsTrigger>
                  <TabsTrigger value="consulting">Consulting</TabsTrigger>
                  <TabsTrigger value="bau">BAU</TabsTrigger>
                </TabsList>
                
                <TabsContent value="license" className="mt-6">
                  {/* Global Total Devices Input */}
                  <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-blue-900 dark:text-blue-100">Global Device Settings</h3>
                      <Button
                        onClick={() => {
                          const totalDevices = nexthinkConfig.totalDevices;
                          setNexthinkConfig(prev => ({
                            ...prev,
                            workplaceExperienceVolume: totalDevices,
                            employeeEngagementVolume: totalDevices,
                            endpointAmplifyVolume: totalDevices,
                            endpointExperienceCentralVolume: totalDevices,
                            collaborationExperienceVolume: totalDevices,
                            applicationExperienceVolume: totalDevices,
                            flowVolume: totalDevices
                          }));
                        }}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                        data-testid="button-apply-to-all-skus"
                      >
                        Apply to All SKUs
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Label className="text-blue-800 dark:text-blue-200 font-medium">Total Devices</Label>
                        <Input
                          type="number"
                          value={nexthinkConfig.totalDevices}
                          onChange={(e) => {
                            setNexthinkConfig(prev => ({
                              ...prev,
                              totalDevices: parseInt(e.target.value) || 0
                            }));
                          }}
                          className="mt-1"
                          placeholder="Enter total device count for all SKUs"
                          data-testid="input-total-devices"
                        />
                        <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
                          Click "Apply to All SKUs" to set this value across all Nexthink license items
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* First three SKUs in horizontal layout - matching Systrack format */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    
                    <div className="border rounded-lg p-4">
                      <Input
                        value={nexthinkConfig.workplaceExperienceLabel}
                        onChange={(e) => setNexthinkConfig({...nexthinkConfig, workplaceExperienceLabel: e.target.value})}
                        className="text-sm font-medium mb-3"
                      />
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
                          <Input
                            type="number"
                            step="0.01"
                            value={nexthinkConfig.workplaceExperienceUnitPrice}
                            onChange={(e) => setNexthinkConfig({...nexthinkConfig, workplaceExperienceUnitPrice: Number(e.target.value)})}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">Device Count</label>
                          <Input
                            type="number"
                            value={nexthinkConfig.workplaceExperienceVolume}
                            onChange={(e) => setNexthinkConfig({...nexthinkConfig, workplaceExperienceVolume: Number(e.target.value)})}
                            className="mt-1"
                          />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Total: {formatCurrency(nexthinkConfig.workplaceExperienceVolume * nexthinkConfig.workplaceExperienceUnitPrice)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="border rounded-lg p-4">
                      <Input
                        value={nexthinkConfig.employeeEngagementLabel}
                        onChange={(e) => setNexthinkConfig({...nexthinkConfig, employeeEngagementLabel: e.target.value})}
                        className="text-sm font-medium mb-3"
                      />
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
                          <Input
                            type="number"
                            step="0.01"
                            value={nexthinkConfig.employeeEngagementUnitPrice}
                            onChange={(e) => setNexthinkConfig({...nexthinkConfig, employeeEngagementUnitPrice: Number(e.target.value)})}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">Device Count</label>
                          <Input
                            type="number"
                            value={nexthinkConfig.employeeEngagementVolume}
                            onChange={(e) => setNexthinkConfig({...nexthinkConfig, employeeEngagementVolume: Number(e.target.value)})}
                            className="mt-1"
                          />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Total: {formatCurrency(nexthinkConfig.employeeEngagementVolume * nexthinkConfig.employeeEngagementUnitPrice)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="border rounded-lg p-4">
                      <Input
                        value={nexthinkConfig.endpointAmplifyLabel}
                        onChange={(e) => setNexthinkConfig({...nexthinkConfig, endpointAmplifyLabel: e.target.value})}
                        className="text-sm font-medium mb-3"
                      />
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
                          <Input
                            type="number"
                            step="0.01"
                            value={nexthinkConfig.endpointAmplifyUnitPrice}
                            onChange={(e) => setNexthinkConfig({...nexthinkConfig, endpointAmplifyUnitPrice: Number(e.target.value)})}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">Device Count</label>
                          <Input
                            type="number"
                            value={nexthinkConfig.endpointAmplifyVolume}
                            onChange={(e) => setNexthinkConfig({...nexthinkConfig, endpointAmplifyVolume: Number(e.target.value)})}
                            className="mt-1"
                          />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Total: {formatCurrency(nexthinkConfig.endpointAmplifyVolume * nexthinkConfig.endpointAmplifyUnitPrice)}
                        </div>
                      </div>
                    </div>
                    
                  </div>
                  
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <Input
                          value={nexthinkConfig.endpointExperienceCentralLabel}
                          onChange={(e) => setNexthinkConfig({...nexthinkConfig, endpointExperienceCentralLabel: e.target.value})}
                          className="text-sm font-medium mb-3"
                        />
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground">Device Count</label>
                            <Input
                              type="number"
                              value={nexthinkConfig.endpointExperienceCentralVolume}
                              onChange={(e) => setNexthinkConfig({...nexthinkConfig, endpointExperienceCentralVolume: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
                            <Input
                              type="number"
                              step="0.01"
                              value={nexthinkConfig.endpointExperienceCentralUnitPrice}
                              onChange={(e) => setNexthinkConfig({...nexthinkConfig, endpointExperienceCentralUnitPrice: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Total: {formatCurrency(nexthinkConfig.endpointExperienceCentralVolume * nexthinkConfig.endpointExperienceCentralUnitPrice)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <Input
                          value={nexthinkConfig.collaborationExperienceLabel}
                          onChange={(e) => setNexthinkConfig({...nexthinkConfig, collaborationExperienceLabel: e.target.value})}
                          className="text-sm font-medium mb-3"
                        />
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground">Device Count</label>
                            <Input
                              type="number"
                              value={nexthinkConfig.collaborationExperienceVolume}
                              onChange={(e) => setNexthinkConfig({...nexthinkConfig, collaborationExperienceVolume: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
                            <Input
                              type="number"
                              step="0.01"
                              value={nexthinkConfig.collaborationExperienceUnitPrice}
                              onChange={(e) => setNexthinkConfig({...nexthinkConfig, collaborationExperienceUnitPrice: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Total: {formatCurrency(nexthinkConfig.collaborationExperienceVolume * nexthinkConfig.collaborationExperienceUnitPrice)}
                        </div>
                      </div>
                    </div>
                    
                  </div>
                  
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <Input
                          value={nexthinkConfig.applicationExperienceLabel}
                          onChange={(e) => setNexthinkConfig({...nexthinkConfig, applicationExperienceLabel: e.target.value})}
                          className="text-sm font-medium mb-3"
                        />
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground">Device Count</label>
                            <Input
                              type="number"
                              value={nexthinkConfig.applicationExperienceVolume}
                              onChange={(e) => setNexthinkConfig({...nexthinkConfig, applicationExperienceVolume: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
                            <Input
                              type="number"
                              step="0.01"
                              value={nexthinkConfig.applicationExperienceUnitPrice}
                              onChange={(e) => setNexthinkConfig({...nexthinkConfig, applicationExperienceUnitPrice: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Total: {formatCurrency(nexthinkConfig.applicationExperienceVolume * nexthinkConfig.applicationExperienceUnitPrice)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <Input
                          value={nexthinkConfig.flowLabel}
                          onChange={(e) => setNexthinkConfig({...nexthinkConfig, flowLabel: e.target.value})}
                          className="text-sm font-medium mb-3"
                        />
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground">Device Count</label>
                            <Input
                              type="number"
                              value={nexthinkConfig.flowVolume}
                              onChange={(e) => setNexthinkConfig({...nexthinkConfig, flowVolume: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">Unit Cost ({selectedCurrency.symbol})</label>
                            <Input
                              type="number"
                              step="0.01"
                              value={nexthinkConfig.flowUnitPrice}
                              onChange={(e) => setNexthinkConfig({...nexthinkConfig, flowUnitPrice: Number(e.target.value)})}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Total: {formatCurrency(nexthinkConfig.flowVolume * nexthinkConfig.flowUnitPrice)}
                        </div>
                      </div>
                    </div>
                    
                  </div>
                  
                  <div className="mt-4 p-3 bg-blue-50 rounded border">
                    <p className="text-sm text-blue-800">
                      <strong>Preview:</strong> Base: {formatCurrency(nexthinkConfig.workplaceExperienceVolume * nexthinkConfig.workplaceExperienceUnitPrice)} | 
                      Add-ons: {formatCurrency(
                        (nexthinkConfig.endpointExperienceCentralVolume * nexthinkConfig.endpointExperienceCentralUnitPrice) +
                        (nexthinkConfig.collaborationExperienceVolume * nexthinkConfig.collaborationExperienceUnitPrice) +
                        (nexthinkConfig.applicationExperienceVolume * nexthinkConfig.applicationExperienceUnitPrice) +
                        (nexthinkConfig.flowVolume * nexthinkConfig.flowUnitPrice)
                      )}
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="consulting" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Offshore Settings for Consulting */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-medium mb-4 text-blue-800">Offshore Configuration</h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Country</Label>
                          <Select value={bauLocationSettings.offshore.country} onValueChange={(value) => {
                            setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, country: value }
                            });
                          }}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-64 overflow-y-auto">
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Hourly Rate ({selectedCurrency.symbol})</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={bauLocationSettings.offshore.wagesPerHour}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, wagesPerHour: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder="35"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Working Hours/Day</Label>
                          <Input
                            type="number"
                            step="0.5"
                            value={bauLocationSettings.offshore.workingHoursPerDay}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, workingHoursPerDay: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>

                    {/* Onsite Settings for Consulting */}
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-medium mb-4 text-green-800">Onsite Configuration</h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-green-700">Country</Label>
                          <Select value={bauLocationSettings.onsite.country} onValueChange={(value) => {
                            setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, country: value }
                            });
                          }}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-64 overflow-y-auto">
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-green-700">Hourly Rate ({selectedCurrency.symbol})</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={bauLocationSettings.onsite.wagesPerHour}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, wagesPerHour: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder="150"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-green-700">Working Hours/Day</Label>
                          <Input
                            type="number"
                            step="0.5"
                            value={bauLocationSettings.onsite.workingHoursPerDay}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, workingHoursPerDay: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="bau" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Offshore Settings for BAU */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-medium mb-4 text-blue-800">Offshore Configuration</h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Country</Label>
                          <Select value={bauLocationSettings.offshore.country} onValueChange={(value) => {
                            setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, country: value }
                            });
                          }}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-64 overflow-y-auto">
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Hourly Rate ({selectedCurrency.symbol})</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={bauLocationSettings.offshore.wagesPerHour}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, wagesPerHour: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder="35"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-blue-700">Working Hours/Day</Label>
                          <Input
                            type="number"
                            step="0.5"
                            value={bauLocationSettings.offshore.workingHoursPerDay}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              offshore: { ...bauLocationSettings.offshore, workingHoursPerDay: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>

                    {/* Onsite Settings for BAU */}
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-medium mb-4 text-green-800">Onsite Configuration</h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-green-700">Country</Label>
                          <Select value={bauLocationSettings.onsite.country} onValueChange={(value) => {
                            setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, country: value }
                            });
                          }}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-64 overflow-y-auto">
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-green-700">Hourly Rate ({selectedCurrency.symbol})</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={bauLocationSettings.onsite.wagesPerHour}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, wagesPerHour: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder="150"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-green-700">Working Hours/Day</Label>
                          <Input
                            type="number"
                            step="0.5"
                            value={bauLocationSettings.onsite.workingHoursPerDay}
                            onChange={(e) => setBauLocationSettings({
                              ...bauLocationSettings,
                              onsite: { ...bauLocationSettings.onsite, workingHoursPerDay: Number(e.target.value) }
                            })}
                            className="mt-1"
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <div className="flex justify-center pt-6 border-t mt-6">
                  <Button 
                    onClick={applyNexthinkConfiguration} 
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    data-testid="button-apply-nexthink-configuration"
                  >
                    Apply Configuration to BOM
                  </Button>
                </div>
              </Tabs>
              )}
            </CardContent>
          </Card>

          {/* BOM Items with Tabs */}
          <Card>
            <CardHeader>
              <CardTitle>BOM Items ({bomItems.length + consultingItems.length + bauItems.length + licenseItems.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overall" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overall">Overall BOM</TabsTrigger>
                  <TabsTrigger value="license">License cost</TabsTrigger>
                  <TabsTrigger value="consulting">Consulting, Governance and Implementation</TabsTrigger>
                  <TabsTrigger value="bau">BAU</TabsTrigger>
                </TabsList>

                <TabsContent value="overall" className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Overall BOM Summary</h3>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="p-2 text-left text-xs font-medium">Category</th>
                          <th className="p-2 text-left text-xs font-medium">Total Cost</th>
                          <th className="p-2 text-left text-xs font-medium">Notes</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t">
                          <td className="p-2 text-xs">License Cost</td>
                          <td className="p-2 text-xs font-medium">
                            {formatCurrency(licenseTotal)}
                          </td>
                          <td className="p-2 text-xs">See License cost tab for details</td>
                        </tr>
                        <tr className="border-t">
                          <td className="p-2 text-xs">Consulting, Governance and Implementation</td>
                          <td className="p-2 text-xs font-medium">
                            {formatCurrency(consultingTotal)}
                          </td>
                          <td className="p-2 text-xs">See Consulting tab for details</td>
                        </tr>
                        <tr className="border-t">
                          <td className="p-2 text-xs">BAU</td>
                          <td className="p-2 text-xs font-medium">
                            {formatCurrency(bauTotal)}
                          </td>
                          <td className="p-2 text-xs">See BAU tab for details</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t mt-6">
                    <div className="text-sm text-muted-foreground">
                      Overall Items: {licenseItems.length + consultingItems.length + bauItems.length} | 
                      Total Cost: {formatCurrency(licenseTotal + consultingTotal + bauTotal)}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="license" className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">License Cost Detailed Breakdown</h3>
                    <Button onClick={addLicenseItem} size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add License Item
                    </Button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="p-2 text-left text-xs font-medium">Category</th>
                          <th className="p-2 text-left text-xs font-medium">Quantity</th>
                          <th className="p-2 text-left text-xs font-medium">Cost/Year</th>
                          <th className="p-2 text-left text-xs font-medium">Duration</th>
                          <th className="p-2 text-left text-xs font-medium">Duration Unit</th>
                          <th className="p-2 text-left text-xs font-medium">One-Time</th>
                          <th className="p-2 text-left text-xs font-medium">Total Cost</th>
                          <th className="p-2 text-left text-xs font-medium">Notes</th>
                          <th className="p-2 text-left text-xs font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {licenseItems.map((item) => (
                          <tr key={item.id} className="border-t">
                            <td className="p-2 text-xs">
                              <Input
                                value={item.category || ''}
                                onChange={(e) => updateLicenseItem(item.id, 'category', e.target.value)}
                                placeholder="Category"
                                className="min-w-[100px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                type="number"
                                value={item.quantity || 0}
                                onChange={(e) => updateLicenseItem(item.id, 'quantity', Number(e.target.value))}
                                className="min-w-[70px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <div className="flex items-center gap-1">
                                <span className="text-xs text-muted-foreground">{selectedCurrency.symbol}</span>
                                <Input
                                  type="number"
                                  step="0.01"
                                  value={item.unitCost || 0}
                                  onChange={(e) => updateLicenseItem(item.id, 'unitCost', Number(e.target.value))}
                                  className="min-w-[80px] text-xs"
                                />
                              </div>
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                type="number"
                                value={item.duration || 0}
                                onChange={(e) => updateLicenseItem(item.id, 'duration', Number(e.target.value))}
                                className="min-w-[70px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.durationUnit || 'Months'}
                                onValueChange={(value) => updateLicenseItem(item.id, 'durationUnit', value)}
                              >
                                <SelectTrigger className="min-w-[70px] text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Weeks">Weeks</SelectItem>
                                  <SelectItem value="Months">Months</SelectItem>
                                  <SelectItem value="Years">Years</SelectItem>
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <div className="flex items-center justify-center">
                                <input
                                  type="checkbox"
                                  checked={item.isOneTime || false}
                                  onChange={(e) => updateLicenseItem(item.id, 'isOneTime', e.target.checked)}
                                  className="w-4 h-4"
                                />
                              </div>
                            </td>
                            <td className="p-2 text-xs">
                              <div className="min-w-[100px] font-medium text-xs">
                                {formatCurrency(item.isOneTime ? (item.quantity || 1) * (item.unitCost || 0) : (item.quantity || 1) * (item.unitCost || 0) * convertDurationToYears(item.duration || 12, item.durationUnit || 'Months'))}
                              </div>
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                value={item.notes || ''}
                                onChange={(e) => updateLicenseItem(item.id, 'notes', e.target.value)}
                                placeholder="Notes"
                                className="min-w-[100px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteLicenseItem(item.id)}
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

                  <div className="flex items-center justify-between pt-4 border-t mt-6">
                    <div className="text-sm text-muted-foreground">
                      License Items: {licenseItems.length} | 
                      Total Cost: {formatCurrency(licenseItems.reduce((sum, item) => sum + (item.isOneTime ? (item.quantity || 1) * (item.unitCost || 0) : (item.quantity || 1) * (item.unitCost || 0) * convertDurationToYears(item.duration || 12, item.durationUnit || 'Months')), 0))}
                    </div>
                    <Button 
                      onClick={() => handleSave(false, false)}
                      disabled={updateBomMutation.isPending}
                      size="sm"
                      data-testid="button-save-license"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save License Items
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="consulting" className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Consulting Detailed Breakdown</h3>
                    <Button onClick={addConsultingItem} size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Consulting Item
                    </Button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="p-2 text-left text-xs font-medium w-32">Category</th>
                          <th className="p-2 text-left text-xs font-medium w-28">Component</th>
                          <th className="p-2 text-left text-xs font-medium w-40">Description</th>
                          <th className="p-2 text-left text-xs font-medium w-16">FTE</th>
                          <th className="p-2 text-left text-xs font-medium w-20">Wages/Per Hour</th>
                          <th className="p-2 text-left text-xs font-medium w-16">Working Hours/Day</th>
                          <th className="p-2 text-left text-xs font-medium w-16">Working Days/Week</th>
                          <th className="p-2 text-left text-xs font-medium w-20">Location</th>
                          <th className="p-2 text-left text-xs font-medium w-24">Country</th>
                          <th className="p-2 text-left text-xs font-medium w-24">Total Cost</th>
                          <th className="p-2 text-left text-xs font-medium w-20">Vendor</th>
                          <th className="p-2 text-left text-xs font-medium w-16">Duration</th>
                          <th className="p-2 text-left text-xs font-medium w-16">Duration Unit</th>
                          <th className="p-2 text-left text-xs font-medium w-32">Notes</th>
                          <th className="p-2 text-left text-xs font-medium w-20">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {consultingItems.map((item) => (
                          <tr key={item.id} className="border-t">
                            <td className="p-2 text-xs">
                              <Input
                                value={item.category || ''}
                                onChange={(e) => updateConsultingItem(item.id, 'category', e.target.value)}
                                placeholder="Category"
                                className="min-w-[100px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Combobox
                                value={item.item || ''}
                                onChange={(value) => updateConsultingItem(item.id, 'item', value)}
                                options={COMPONENTS}
                                placeholder="Component"
                                className="min-w-[120px]"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Combobox
                                value={item.description || ''}
                                onChange={(value) => updateConsultingItem(item.id, 'description', value)}
                                options={DESCRIPTIONS}
                                placeholder="Description"
                                className="min-w-[150px]"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                type="number"
                                value={item.quantity || 0}
                                onChange={(e) => updateConsultingItem(item.id, 'quantity', Number(e.target.value))}
                                className="min-w-[70px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <div className="flex items-center gap-1">
                                <span className="text-xs text-muted-foreground">{selectedCurrency.symbol}</span>
                                <Input
                                  type="number"
                                  step="0.01"
                                  value={item.wagesPerHour || 75}
                                  onChange={(e) => updateConsultingItem(item.id, 'wagesPerHour', Number(e.target.value))}
                                  className="min-w-[80px] text-xs"
                                />
                              </div>
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                type="number"
                                step="0.5"
                                value={item.workingHoursPerDay || ''}
                                onChange={(e) => updateConsultingItem(item.id, 'workingHoursPerDay', Number(e.target.value))}
                                className="min-w-[90px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.workingDaysPerWeek?.toString() || '5'}
                                onValueChange={(value) => updateConsultingItem(item.id, 'workingDaysPerWeek', Number(value))}
                              >
                                <SelectTrigger className="min-w-[70px] text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {[0, 1, 2, 3, 4, 5, 6, 7].map((days) => (
                                    <SelectItem key={days} value={days.toString()}>
                                      {days}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.location || ''}
                                onValueChange={(value) => updateConsultingItem(item.id, 'location', value)}
                              >
                                <SelectTrigger className="min-w-[90px] text-xs">
                                  <SelectValue placeholder="Location" />
                                </SelectTrigger>
                                <SelectContent>
                                  {LOCATIONS.map((location) => (
                                    <SelectItem key={location} value={location}>
                                      {location}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.country || ''}
                                onValueChange={(value) => updateConsultingItem(item.id, 'country', value)}
                              >
                                <SelectTrigger className="min-w-[120px] text-xs">
                                  <SelectValue placeholder="Country" />
                                </SelectTrigger>
                                <SelectContent>
                                  {COUNTRIES.map((country) => (
                                    <SelectItem key={country} value={country}>
                                      {country}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <div className="min-w-[100px] font-medium text-xs">
                                {formatCurrency((item.wagesPerHour || 75) * (item.workingHoursPerDay || 0) * (item.workingDaysPerWeek || 5) * convertDurationToWeeks(item.duration || 12, item.durationUnit || 'Weeks') * (item.quantity || 1))}
                              </div>
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                value={item.vendor || ''}
                                onChange={(e) => updateConsultingItem(item.id, 'vendor', e.target.value)}
                                placeholder="Vendor"
                                className="min-w-[90px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                type="number"
                                value={item.duration || 0}
                                onChange={(e) => updateConsultingItem(item.id, 'duration', Number(e.target.value))}
                                className="min-w-[70px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.durationUnit || 'Weeks'}
                                onValueChange={(value) => updateConsultingItem(item.id, 'durationUnit', value)}
                              >
                                <SelectTrigger className="min-w-[70px] text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Weeks">Weeks</SelectItem>
                                  <SelectItem value="Months">Months</SelectItem>
                                  <SelectItem value="Years">Years</SelectItem>
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                value={item.notes || ''}
                                onChange={(e) => updateConsultingItem(item.id, 'notes', e.target.value)}
                                placeholder="Notes"
                                className="min-w-[100px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteConsultingItem(item.id)}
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

                  <div className="flex items-center justify-between pt-4 border-t mt-6">
                    <div className="text-sm text-muted-foreground">
                      Consulting Items: {consultingItems.length} | 
                      Total Cost: {formatCurrency(consultingItems.reduce((sum, item) => sum + ((item.wagesPerHour || 75) * (item.workingHoursPerDay || 0) * (item.workingDaysPerWeek || 5) * convertDurationToWeeks(item.duration || 12, item.durationUnit || 'Weeks') * (item.quantity || 1)), 0))}
                    </div>
                    <Button 
                      onClick={() => handleSave(false, false)}
                      disabled={updateBomMutation.isPending}
                      size="sm"
                      data-testid="button-save-consulting"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Consulting Items
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="bau" className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">BAU Detailed Breakdown</h3>
                    <Button onClick={addBauItem} size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add BAU Item
                    </Button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="p-2 text-left text-xs font-medium w-32">Category</th>
                          <th className="p-2 text-left text-xs font-medium w-28">Component</th>
                          <th className="p-2 text-left text-xs font-medium w-40">Description</th>
                          <th className="p-2 text-left text-xs font-medium w-16">FTE</th>
                          <th className="p-2 text-left text-xs font-medium w-20">Wages/Per Hour</th>
                          <th className="p-2 text-left text-xs font-medium w-16">Working Hours/Day</th>
                          <th className="p-2 text-left text-xs font-medium w-16">Working Days/Week</th>
                          <th className="p-2 text-left text-xs font-medium w-20">Location</th>
                          <th className="p-2 text-left text-xs font-medium w-24">Country</th>
                          <th className="p-2 text-left text-xs font-medium w-24">Total Cost</th>
                          <th className="p-2 text-left text-xs font-medium w-20">Vendor</th>
                          <th className="p-2 text-left text-xs font-medium w-16">Duration</th>
                          <th className="p-2 text-left text-xs font-medium w-16">Duration Unit</th>
                          <th className="p-2 text-left text-xs font-medium w-32">Notes</th>
                          <th className="p-2 text-left text-xs font-medium w-20">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bauItems.map((item) => (
                          <tr key={item.id} className="border-t">
                            <td className="p-2 text-xs">
                              <Input
                                value={item.category || ''}
                                onChange={(e) => updateBauItem(item.id, 'category', e.target.value)}
                                placeholder="Category"
                                className="min-w-[100px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Combobox
                                value={item.item || ''}
                                onChange={(value) => updateBauItem(item.id, 'item', value)}
                                options={COMPONENTS}
                                placeholder="Component"
                                className="min-w-[120px]"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Combobox
                                value={item.description || ''}
                                onChange={(value) => updateBauItem(item.id, 'description', value)}
                                options={DESCRIPTIONS}
                                placeholder="Description"
                                className="min-w-[150px]"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                type="number"
                                value={item.quantity || 0}
                                onChange={(e) => updateBauItem(item.id, 'quantity', Number(e.target.value))}
                                className="min-w-[70px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <div className="flex items-center gap-1">
                                <span className="text-xs text-muted-foreground">{selectedCurrency.symbol}</span>
                                <Input
                                  type="number"
                                  step="0.01"
                                  value={item.wagesPerHour || 75}
                                  onChange={(e) => updateBauItem(item.id, 'wagesPerHour', Number(e.target.value))}
                                  className="min-w-[80px] text-xs"
                                />
                              </div>
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                type="number"
                                step="0.5"
                                value={item.workingHoursPerDay || ''}
                                onChange={(e) => updateBauItem(item.id, 'workingHoursPerDay', Number(e.target.value))}
                                className="min-w-[90px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.workingDaysPerWeek?.toString() || '5'}
                                onValueChange={(value) => updateBauItem(item.id, 'workingDaysPerWeek', Number(value))}
                              >
                                <SelectTrigger className="min-w-[70px] text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {[0, 1, 2, 3, 4, 5, 6, 7].map((days) => (
                                    <SelectItem key={days} value={days.toString()}>
                                      {days}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.location || ''}
                                onValueChange={(value) => updateBauItem(item.id, 'location', value)}
                              >
                                <SelectTrigger className="min-w-[90px] text-xs">
                                  <SelectValue placeholder="Location" />
                                </SelectTrigger>
                                <SelectContent>
                                  {LOCATIONS.map((location) => (
                                    <SelectItem key={location} value={location}>
                                      {location}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.country || ''}
                                onValueChange={(value) => updateBauItem(item.id, 'country', value)}
                              >
                                <SelectTrigger className="min-w-[120px] text-xs">
                                  <SelectValue placeholder="Country" />
                                </SelectTrigger>
                                <SelectContent>
                                  {COUNTRIES.map((country) => (
                                    <SelectItem key={country} value={country}>
                                      {country}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <div className="min-w-[100px] font-medium text-xs">
                                {formatCurrency((item.wagesPerHour || 75) * (item.workingHoursPerDay || 0) * (item.workingDaysPerWeek || 5) * convertDurationToWeeks(item.duration || 12, item.durationUnit || 'Weeks') * (item.quantity || 1))}
                              </div>
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                value={item.vendor || ''}
                                onChange={(e) => updateBauItem(item.id, 'vendor', e.target.value)}
                                placeholder="Vendor"
                                className="min-w-[90px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                type="number"
                                value={item.duration || 0}
                                onChange={(e) => updateBauItem(item.id, 'duration', Number(e.target.value))}
                                className="min-w-[70px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Select
                                value={item.durationUnit || 'Months'}
                                onValueChange={(value) => updateBauItem(item.id, 'durationUnit', value)}
                              >
                                <SelectTrigger className="min-w-[70px] text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Weeks">Weeks</SelectItem>
                                  <SelectItem value="Months">Months</SelectItem>
                                  <SelectItem value="Years">Years</SelectItem>
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="p-2 text-xs">
                              <Input
                                value={item.notes || ''}
                                onChange={(e) => updateBauItem(item.id, 'notes', e.target.value)}
                                placeholder="Notes"
                                className="min-w-[100px] text-xs"
                              />
                            </td>
                            <td className="p-2 text-xs">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteBauItem(item.id)}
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

                  <div className="flex items-center justify-between pt-4 border-t mt-6">
                    <div className="text-sm text-muted-foreground">
                      BAU Items: {bauItems.length} | 
                      Total Cost: {formatCurrency(bauItems.reduce((sum, item) => sum + ((item.wagesPerHour || 75) * (item.workingHoursPerDay || 0) * (item.workingDaysPerWeek || 5) * convertDurationToWeeks(item.duration || 12, item.durationUnit || 'Weeks') * (item.quantity || 1)), 0))}
                    </div>
                    <Button 
                      onClick={() => handleSave(false, false)}
                      disabled={updateBomMutation.isPending}
                      size="sm"
                      data-testid="button-save-bau"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save BAU Items
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>

            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Save as Template Dialog */}
      <Dialog open={showSaveTemplateDialog} onOpenChange={setShowSaveTemplateDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Save as Template</DialogTitle>
            <DialogDescription>
              Save this BOM as a reusable template for future projects. Your template will be available in the Templates tab.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="template-name" className="text-right">
                Name
              </Label>
              <Input
                id="template-name"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Enter template name"
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="template-description" className="text-right">
                Description
              </Label>
              <Textarea
                id="template-description"
                value={templateDescription}
                onChange={(e) => setTemplateDescription(e.target.value)}
                placeholder="Enter template description (optional)"
                className="col-span-3"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setShowSaveTemplateDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveTemplate}>
              <Bookmark className="w-4 h-4 mr-2" />
              Save Template
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}