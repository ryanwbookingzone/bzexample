import ProductPage from "@/components/ProductPage";
import {
  CreditCard,
  Gamepad2,
  Glasses,
  Target,
  Trophy,
} from "lucide-react";

export default function Entertainment() {
  return (
    <ProductPage
      category="Entertainment"
      categoryColor="#06B6D4"
      title="Entertainment"
      subtitle="Every Attraction, One Dashboard"
      description="Manage your entire entertainment center from arcade machines to bowling lanes, laser tag arenas to VR stations. One unified platform for all your attractions."
      heroImage="/images/industry/entertainment_hero.png"
      heroImageAlt="Entertainment Module Dashboard"
      heroVideo="/videos/industry/entertainment_demo.mp4"
      featuresImage="/images/modules/entertainment_features_generated.webp"
      features={[
        {
          icon: Gamepad2,
          title: "Arcade Machines",
          description:
            "Track earnings, maintenance, and uptime for every machine. Monitor real-time performance.",
        },
        {
          icon: Trophy,
          title: "Bowling Lanes",
          description:
            "Lane booking, scoring integration, and shoe rental tracking with party packages.",
        },
        {
          icon: Target,
          title: "Laser Tag",
          description:
            "Session scheduling, team management, leaderboards, and arena capacity management.",
        },
        {
          icon: Glasses,
          title: "VR Stations",
          description:
            "Experience library management, session timing, and equipment tracking.",
        },
        {
          icon: CreditCard,
          title: "Game Cards",
          description:
            "Reloadable game cards, ticket redemption, loyalty points, and kiosk management.",
        },
      ]}
      benefits={[
        "Unified attraction management",
        "Real-time machine monitoring",
        "Automated maintenance alerts",
        "Customer loyalty tracking",
        "Party & event booking",
        "Revenue optimization",
      ]}
      integrations={[
        "ERPNext Core",
        "Game Card Systems",
        "Scoring Systems",
        "VR Platforms",
        "Payment Terminals",
        "Digital Signage",
      ]}
      prevModule={{ name: "Cinema", href: "/industry/cinema" }}
      nextModule={{ name: "Hospitality", href: "/industry/hospitality" }}
      ctaTitle="Level Up Your Operations"
      ctaDescription="Manage every attraction from one powerful dashboard."
    />
  );
}
