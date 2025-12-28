import ProductPage from "@/components/ProductPage";
import {
  Award,
  Gift,
  Layers,
  Star,
  TrendingUp,
} from "lucide-react";

export default function Membership() {
  return (
    <ProductPage
      category="Membership"
      categoryColor="#EAB308"
      title="Membership"
      subtitle="Loyalty That Drives Growth"
      description="Build lasting customer relationships with a powerful membership and loyalty platform. Create tiered programs, track points, and reward your best customers."
      heroImage="/images/industry/membership_hero.png"
      heroImageAlt="Membership Module Dashboard"
      heroVideo="/videos/industry/membership_demo.mp4"
      features={[
        {
          icon: Layers,
          title: "Tier Management",
          description:
            "Create Bronze, Silver, Gold, Platinum tiers with unique benefits and upgrade paths.",
        },
        {
          icon: Star,
          title: "Points System",
          description:
            "Flexible points earning and redemption rules with bonus multipliers and promotions.",
        },
        {
          icon: Gift,
          title: "Rewards Catalog",
          description:
            "Manage redeemable rewards, experiences, and exclusive member offers.",
        },
        {
          icon: Award,
          title: "Member Benefits",
          description:
            "Exclusive discounts, early access, birthday rewards, and VIP experiences.",
        },
        {
          icon: TrendingUp,
          title: "Analytics",
          description:
            "Member engagement metrics, lifetime value tracking, and program ROI analysis.",
        },
      ]}
      benefits={[
        "Increase customer retention",
        "Drive repeat visits",
        "Personalized experiences",
        "Data-driven insights",
        "Automated communications",
        "Cross-sell opportunities",
      ]}
      integrations={[
        "ERPNext Core",
        "POS Systems",
        "Email Marketing",
        "SMS Platforms",
        "Mobile Apps",
        "Payment Systems",
      ]}
      prevModule={{ name: "ScooterBug", href: "/industry/scooterbug" }}
      nextModule={{ name: "CRM", href: "/tools/crm" }}
      ctaTitle="Build Customer Loyalty"
      ctaDescription="Turn one-time visitors into lifelong customers with a powerful loyalty platform."
    />
  );
}
