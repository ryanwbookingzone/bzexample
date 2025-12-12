import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function WorkstationPage() {
  return (
    <ComingSoonPage
      moduleName="Workstation"
      description="Manage manufacturing workstations, machines, and production centers. Track capacity and availability."
      suggestedLinks={[
        { label: "Manufacturing Dashboard", href: "/manufacturing" },
        { label: "Work Orders", href: "/manufacturing/work-order" },
        { label: "Asset Maintenance", href: "/assets/maintenance" },
      ]}
    />
  );
}

