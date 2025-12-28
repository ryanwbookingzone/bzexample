import ProductPage from "@/components/ProductPage";
import {
  BarChart3,
  Calendar,
  Clapperboard,
  Popcorn,
  Ticket,
} from "lucide-react";

export default function Cinema() {
  return (
    <ProductPage
      category="Cinema"
      categoryColor="#DC2626"
      title="Cinema"
      subtitle="Lights, Camera, Operations"
      description="Run your movie theater like a blockbuster. From showtimes and ticketing to concessions and box office reporting, manage every aspect of your cinema operations from one powerful platform."
      heroImage="/images/industry/cinema_hero.png"
      heroImageAlt="Cinema Module Dashboard"
      heroVideo="/videos/industry/cinema_demo.mp4"
      featuresImage="/images/modules/cinema_features_generated.webp"
      features={[
        {
          icon: Calendar,
          title: "Showtimes",
          description:
            "Schedule movies across all screens with drag-and-drop ease. Manage premieres and special events.",
        },
        {
          icon: Ticket,
          title: "Ticketing",
          description:
            "Online and box office ticket sales with interactive seat selection and dynamic pricing.",
        },
        {
          icon: Popcorn,
          title: "Concessions",
          description:
            "Manage snack bar inventory, POS integration, and combo deals to maximize F&B revenue.",
        },
        {
          icon: Clapperboard,
          title: "Screen Management",
          description:
            "Monitor projector status, screen assignments, and technical specifications.",
        },
        {
          icon: BarChart3,
          title: "Box Office Reports",
          description:
            "Real-time revenue and attendance analytics with distributor reporting.",
        },
      ]}
      benefits={[
        "Maximize seat utilization",
        "Dynamic ticket pricing",
        "Integrated loyalty programs",
        "Distributor compliance",
        "Mobile ticket scanning",
        "Real-time analytics",
      ]}
      integrations={[
        "ERPNext Core",
        "Payment Gateways",
        "Movie Databases",
        "Digital Signage",
        "Loyalty Systems",
        "Distributor APIs",
      ]}
      prevModule={{ name: "Commerce", href: "/modules/commerce" }}
      nextModule={{ name: "Entertainment", href: "/industry/entertainment" }}
      ctaTitle="Premiere Your Operations"
      ctaDescription="Give your cinema the technology it deserves with a purpose-built management platform."
    />
  );
}
