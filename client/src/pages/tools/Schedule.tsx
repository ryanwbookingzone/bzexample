import ProductPage from "@/components/ProductPage";
import {
  Calendar,
  Clock,
  Globe,
  Users,
  Video,
} from "lucide-react";

export default function Schedule() {
  return (
    <ProductPage
      category="Schedule"
      categoryColor="#8B5CF6"
      title="Schedule"
      subtitle="Booking Made Beautiful"
      description="Let customers book time with you effortlessly. From consultations to demos, manage your availability and automate scheduling with a powerful booking platform."
      heroImage="/images/modules/schedule_hero_generated.webp"
      heroImageAlt="Schedule Module Dashboard"
      features={[
        {
          icon: Calendar,
          title: "Booking Pages",
          description:
            "Beautiful, branded booking pages that let customers choose available times.",
        },
        {
          icon: Clock,
          title: "Availability Management",
          description:
            "Set your working hours, buffer times, and booking limits across calendars.",
        },
        {
          icon: Video,
          title: "Virtual Meetings",
          description:
            "Automatic Zoom, Google Meet, or Teams links for video appointments.",
        },
        {
          icon: Users,
          title: "Team Scheduling",
          description:
            "Round-robin and collective scheduling for teams and departments.",
        },
        {
          icon: Globe,
          title: "Timezone Smart",
          description:
            "Automatic timezone detection for global customers and teams.",
        },
      ]}
      benefits={[
        "Eliminate scheduling back-and-forth",
        "Reduce no-shows with reminders",
        "Custom booking flows",
        "Payment collection",
        "Calendar sync",
        "Embed anywhere",
      ]}
      poweredBy="Cal.com"
      integrations={[
        "ERPNext Core",
        "Google Calendar",
        "Outlook",
        "Zoom",
        "Google Meet",
        "Stripe",
      ]}
      prevModule={{ name: "CRM", href: "/tools/crm" }}
      nextModule={{ name: "AI Engine", href: "/tools/ai" }}
      ctaTitle="Simplify Scheduling"
      ctaDescription="Let customers book time with you without the back-and-forth."
    />
  );
}
