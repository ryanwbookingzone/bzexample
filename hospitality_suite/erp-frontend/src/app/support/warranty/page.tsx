import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function WarrantyPage() {
  return (
    <ComingSoonPage
      moduleName="Warranty Claim"
      description="Process warranty claims for products and services. Track claim status and approvals."
      suggestedLinks={[
        { label: "Support Dashboard", href: "/support" },
        { label: "Issues", href: "/support/issue" },
        { label: "Quality", href: "/quality" },
      ]}
    />
  );
}

