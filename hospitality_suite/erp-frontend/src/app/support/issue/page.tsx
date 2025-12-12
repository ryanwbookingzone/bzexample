import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function IssuePage() {
  return (
    <ComingSoonPage
      moduleName="Issue Tracking"
      description="Track customer support issues and tickets. Manage resolution workflow and SLA compliance."
      suggestedLinks={[
        { label: "Support Dashboard", href: "/support" },
        { label: "SLA Management", href: "/support/sla" },
        { label: "Customers", href: "/customers" },
      ]}
    />
  );
}

