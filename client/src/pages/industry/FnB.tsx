import ProductPage from "@/components/ProductPage";
import {
  Calculator,
  ChefHat,
  CreditCard,
  LayoutGrid,
  UtensilsCrossed,
} from "lucide-react";

export default function FnB() {
  return (
    <ProductPage
      category="Food & Beverage"
      categoryColor="#F97316"
      title="Food & Beverage"
      subtitle="From Order to Table, Seamlessly"
      description="Run your restaurant operations with precision. From POS and kitchen display to table management and recipe costing, serve your customers faster and more profitably."
      heroImage="/images/industry/fnb_hero.png"
      heroImageAlt="Food and Beverage Module Dashboard"
      heroVideo="/videos/industry/fnb_demo.mp4"
      featuresImage="/images/modules/fnb_features_generated.webp"
      features={[
        {
          icon: CreditCard,
          title: "POS (Point of Sale)",
          description:
            "Fast order entry with table and takeout support, split bills, and tip management.",
        },
        {
          icon: ChefHat,
          title: "Kitchen Display",
          description:
            "Real-time order routing and prep tracking with priority management and bump screens.",
        },
        {
          icon: LayoutGrid,
          title: "Table Management",
          description:
            "Visual floor plan with reservation management, waitlist, and table status tracking.",
        },
        {
          icon: UtensilsCrossed,
          title: "Menu Builder",
          description:
            "Create menus with categories, modifiers, pricing tiers, and seasonal specials.",
        },
        {
          icon: Calculator,
          title: "Recipe Costing",
          description:
            "Track ingredient costs, calculate profit margins, and optimize menu pricing.",
        },
      ]}
      benefits={[
        "Faster table turns",
        "Reduced order errors",
        "Optimized food costs",
        "Real-time inventory",
        "Staff scheduling",
        "Customer insights",
      ]}
      integrations={[
        "ERPNext Core",
        "Payment Terminals",
        "Delivery Platforms",
        "Reservation Systems",
        "Inventory Module",
        "Loyalty Programs",
      ]}
      prevModule={{ name: "Hospitality", href: "/industry/hospitality" }}
      nextModule={{ name: "ScooterBug", href: "/industry/scooterbug" }}
      ctaTitle="Serve Up Success"
      ctaDescription="Give your restaurant the technology edge it needs to thrive."
    />
  );
}
