import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function QualityInspectionPage() {
  return (
    <ComingSoonPage
      moduleName="Quality Inspection"
      description="Perform quality inspections on received materials and manufactured items. Record inspection results."
      suggestedLinks={[
        { label: "Quality Dashboard", href: "/quality" },
        { label: "Manufacturing", href: "/manufacturing" },
        { label: "Purchase Receipt", href: "/buying/receipt" },
      ]}
    />
  );
}

