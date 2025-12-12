import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function QualityProcedurePage() {
  return (
    <ComingSoonPage
      moduleName="Quality Procedure"
      description="Document and manage quality procedures, SOPs, and work instructions. Ensure process compliance."
      suggestedLinks={[
        { label: "Quality Dashboard", href: "/quality" },
        { label: "Quality Inspection", href: "/quality/inspection" },
      ]}
    />
  );
}

