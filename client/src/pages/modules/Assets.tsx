import ProductPage from "@/components/ProductPage";
import {
  Building2,
  Calendar,
  FileText,
  TrendingDown,
  Wrench,
} from "lucide-react";

export default function Assets() {
  return (
    <ProductPage
      category="Assets"
      categoryColor="#64748B"
      title="Assets"
      subtitle="Track Every Asset, Every Dollar"
      description="Maintain complete visibility over your fixed assets from acquisition to disposal. Track depreciation, schedule maintenance, and ensure compliance with comprehensive asset lifecycle management."
      heroImage="/images/modules/assets_hero.png"
      heroImageAlt="Assets Module Dashboard"
      heroVideo="/videos/modules/assets_demo.mp4"
      features={[
        {
          icon: FileText,
          title: "Asset Register",
          description:
            "Complete asset inventory with categories, locations, custodians, and documentation.",
        },
        {
          icon: TrendingDown,
          title: "Depreciation",
          description:
            "Automated depreciation calculations with multiple methods (straight-line, declining balance).",
        },
        {
          icon: Wrench,
          title: "Maintenance",
          description:
            "Schedule preventive maintenance, track repairs, and manage service contracts.",
        },
        {
          icon: Calendar,
          title: "Asset Lifecycle",
          description:
            "Track assets from acquisition through disposal with complete audit trail.",
        },
        {
          icon: Building2,
          title: "Location Tracking",
          description:
            "Track asset locations, transfers, and assignments across departments and sites.",
        },
      ]}
      benefits={[
        "Reduce asset loss",
        "Optimize maintenance costs",
        "Accurate depreciation",
        "Compliance reporting",
        "Insurance documentation",
        "Disposal management",
      ]}
      integrations={[
        "ERPNext Core",
        "Finance Module",
        "Barcode Systems",
        "IoT Sensors",
        "Insurance Systems",
        "Procurement",
      ]}
      prevModule={{ name: "Projects", href: "/modules/projects" }}
      nextModule={{ name: "Commerce", href: "/modules/commerce" }}
      ctaTitle="Protect Your Investments"
      ctaDescription="Get complete visibility and control over your fixed assets."
    />
  );
}
