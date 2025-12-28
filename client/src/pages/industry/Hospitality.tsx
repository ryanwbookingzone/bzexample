import ProductPage from "@/components/ProductPage";
import {
  BedDouble,
  Calendar,
  ClipboardList,
  Receipt,
  Sparkles,
} from "lucide-react";

export default function Hospitality() {
  return (
    <ProductPage
      category="Hospitality"
      categoryColor="#6366F1"
      title="Hospitality"
      subtitle="Elevate Every Guest Experience"
      description="Deliver exceptional guest experiences with a comprehensive hotel management system. From reservations to housekeeping, manage every touchpoint of the guest journey."
      heroImage="/images/industry/hospitality_hero.png"
      heroImageAlt="Hospitality Module Dashboard"
      heroVideo="/videos/industry/hospitality_demo.mp4"
      featuresImage="/images/modules/hospitality_features_generated.webp"
      features={[
        {
          icon: Calendar,
          title: "Reservations",
          description:
            "Online and walk-in booking with real-time availability, rate management, and channel integration.",
        },
        {
          icon: BedDouble,
          title: "Room Management",
          description:
            "Track room status, assignments, and housekeeping with visual floor plans.",
        },
        {
          icon: Receipt,
          title: "Guest Folio",
          description:
            "Complete guest billing, payment tracking, and integrated POS charges.",
        },
        {
          icon: Sparkles,
          title: "Housekeeping",
          description:
            "Task assignment, tracking, inspection workflows, and mobile housekeeping app.",
        },
        {
          icon: ClipboardList,
          title: "Front Desk",
          description:
            "Streamlined check-in, check-out, and guest services with ID scanning.",
        },
      ]}
      benefits={[
        "Maximize occupancy",
        "Streamline operations",
        "Enhance guest satisfaction",
        "Revenue management",
        "OTA integration",
        "Mobile check-in",
      ]}
      poweredBy="Frappe Hospitality"
      integrations={[
        "ERPNext Core",
        "Booking.com",
        "Expedia",
        "Airbnb",
        "Payment Gateways",
        "Door Lock Systems",
      ]}
      prevModule={{ name: "Entertainment", href: "/industry/entertainment" }}
      nextModule={{ name: "Food & Beverage", href: "/industry/fnb" }}
      ctaTitle="Delight Your Guests"
      ctaDescription="Create memorable experiences with a purpose-built hospitality platform."
    />
  );
}
