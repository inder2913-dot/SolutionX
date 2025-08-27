import { useRoute } from "wouter";
import BomEditor from "@/components/bom-editor";
import { useLocation } from "wouter";

export default function BomEditorPage() {
  const [, params] = useRoute("/bom/:bomId/deal/:dealId");
  const [, setLocation] = useLocation();
  
  if (!params) {
    return <div>BOM not found</div>;
  }

  const { bomId, dealId } = params;

  const handleBack = () => {
    setLocation(`/`);
  };

  return (
    <BomEditor 
      bomId={bomId} 
      dealId={dealId} 
      onBack={handleBack}
    />
  );
}