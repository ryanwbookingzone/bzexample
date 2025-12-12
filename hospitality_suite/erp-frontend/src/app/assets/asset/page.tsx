import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function AssetPage() {
  return (
    <ComingSoonPage
      moduleName="Asset Management"
      description="Manage fixed assets including equipment, vehicles, and property. Track asset details, value, and location."
      suggestedLinks={[
        { label: "Assets Dashboard", href: "/assets" },
        { label: "Asset Category", href: "/assets/category" },
        { label: "Asset Maintenance", href: "/assets/maintenance" },
      ]}
    />
  );
}

