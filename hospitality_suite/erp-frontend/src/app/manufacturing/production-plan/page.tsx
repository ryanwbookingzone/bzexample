import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function ProductionPlanPage() {
  return (
    <ComingSoonPage
      moduleName="Production Plan"
      description="Plan production runs based on sales orders and forecasts. Generate work orders and material requests."
      suggestedLinks={[
        { label: "Manufacturing Dashboard", href: "/manufacturing" },
        { label: "Work Orders", href: "/manufacturing/work-order" },
        { label: "Material Request", href: "/stock/material-request" },
      ]}
    />
  );
}

