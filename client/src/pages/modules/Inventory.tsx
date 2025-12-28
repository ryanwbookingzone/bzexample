import ProductPage from "@/components/ProductPage";
import {
  AlertTriangle,
  MapPin,
  Package,
  QrCode,
  Warehouse,
} from "lucide-react";

export default function Inventory() {
  return (
    <ProductPage
      category="Inventory"
      categoryColor="#F59E0B"
      title="Inventory"
      subtitle="Real-Time Stock Visibility"
      description="Take control of your inventory with real-time stock tracking across all locations. From warehouse management to barcode scanning, optimize your supply chain and never run out of stock again."
      heroImage="/images/modules/inventory_hero.png"
      heroImageAlt="Inventory Module Dashboard"
      heroVideo="/videos/modules/inventory_demo.mp4"
      featuresImage="/images/modules/inventory_features_generated.webp"
      features={[
        {
          icon: Package,
          title: "Stock Management",
          description:
            "Real-time stock levels, batch tracking, and serial number management across all locations.",
        },
        {
          icon: Warehouse,
          title: "Warehouse Operations",
          description:
            "Optimize picking, packing, and shipping workflows with zone-based warehouse management.",
        },
        {
          icon: QrCode,
          title: "Barcode/QR Scanning",
          description:
            "Instant item lookup and inventory updates with mobile barcode and QR code scanning.",
        },
        {
          icon: AlertTriangle,
          title: "Reorder Points",
          description:
            "Automated alerts when stock falls below threshold with smart reorder suggestions.",
        },
        {
          icon: MapPin,
          title: "Multi-Location",
          description:
            "Manage inventory across unlimited warehouses with inter-location transfers.",
        },
      ]}
      benefits={[
        "Reduce stockouts by 90%",
        "Optimize warehouse space",
        "Automated stock valuation",
        "Batch and expiry tracking",
        "Mobile inventory counts",
        "Supplier integration",
      ]}
      integrations={[
        "ERPNext Core",
        "Barcode Scanners",
        "Shipping Carriers",
        "Supplier Portals",
        "E-commerce Platforms",
        "POS Systems",
      ]}
      prevModule={{ name: "HR", href: "/modules/hr" }}
      nextModule={{ name: "Projects", href: "/modules/projects" }}
      ctaTitle="Never Run Out of Stock"
      ctaDescription="Get real-time visibility into your inventory across all locations."
    />
  );
}
