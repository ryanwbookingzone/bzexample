import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function AssetMovementPage() {
  return (
    <ComingSoonPage
      moduleName="Asset Movement"
      description="Track asset transfers between locations, departments, or employees. Maintain custody records."
      suggestedLinks={[
        { label: "Assets Dashboard", href: "/assets" },
        { label: "Asset Management", href: "/assets/asset" },
      ]}
    />
  );
}

