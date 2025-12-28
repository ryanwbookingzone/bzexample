import ProductPage from "@/components/ProductPage";
import {
  Calendar,
  ClipboardCheck,
  MapPin,
  Users,
  Wrench,
} from "lucide-react";

export default function ScooterBug() {
  return (
    <ProductPage
      category="ScooterBug"
      categoryColor="#22C55E"
      title="ScooterBug"
      subtitle="Mobility Rentals, Simplified"
      description="Manage your equipment rental operations with ease. From scooters and wheelchairs to ECVs, track inventory, bookings, maintenance, and customer relationships in one platform."
      heroImage="/images/industry/scooterbug_hero.png"
      heroImageAlt="ScooterBug Module Dashboard"
      heroVideo="/videos/industry/scooterbug_demo.mp4"
      features={[
        {
          icon: Calendar,
          title: "Booking Management",
          description:
            "Online and walk-in reservations with availability calendar and automated confirmations.",
        },
        {
          icon: MapPin,
          title: "Equipment Tracking",
          description:
            "Real-time equipment status, location tracking, and fleet utilization analytics.",
        },
        {
          icon: Wrench,
          title: "Maintenance",
          description:
            "Scheduled maintenance, damage reporting, and repair tracking for every unit.",
        },
        {
          icon: Users,
          title: "Customer Management",
          description:
            "Customer profiles, rental history, waivers, and communication preferences.",
        },
        {
          icon: ClipboardCheck,
          title: "Check-In/Check-Out",
          description:
            "Streamlined pickup and return process with condition documentation.",
        },
      ]}
      benefits={[
        "Maximize fleet utilization",
        "Reduce equipment downtime",
        "Streamline operations",
        "Improve customer service",
        "Automated billing",
        "Damage documentation",
      ]}
      integrations={[
        "ERPNext Core",
        "Payment Gateways",
        "GPS Tracking",
        "Digital Waivers",
        "SMS/Email",
        "Accounting",
      ]}
      prevModule={{ name: "Food & Beverage", href: "/industry/fnb" }}
      nextModule={{ name: "Membership", href: "/industry/membership" }}
      ctaTitle="Roll Out Better Operations"
      ctaDescription="Give your rental business the tools it needs to serve more customers."
    />
  );
}
