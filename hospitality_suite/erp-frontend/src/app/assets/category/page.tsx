import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function AssetCategoryPage() {
  return (
    <ComingSoonPage
      moduleName="Asset Category"
      description="Configure asset categories, depreciation methods, and accounting rules for different asset types."
      suggestedLinks={[
        { label: "Assets Dashboard", href: "/assets" },
        { label: "Asset Management", href: "/assets/asset" },
        { label: "Asset Depreciation", href: "/assets/depreciation" },
      ]}
    />
  );
}

