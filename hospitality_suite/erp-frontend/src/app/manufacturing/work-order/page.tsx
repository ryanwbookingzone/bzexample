import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function WorkOrderPage() {
  return (
    <ComingSoonPage
      moduleName="Work Order"
      description="Create and manage production work orders. Schedule manufacturing, track progress, and record completions."
      suggestedLinks={[
        { label: "Manufacturing Dashboard", href: "/manufacturing" },
        { label: "Production Plan", href: "/manufacturing/production-plan" },
        { label: "BOM", href: "/bom" },
      ]}
    />
  );
}

