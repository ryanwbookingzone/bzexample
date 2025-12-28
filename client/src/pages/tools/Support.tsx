import ProductPage from "@/components/ProductPage";
import {
  Clock,
  Headphones,
  MessageSquare,
  Target,
  Ticket,
} from "lucide-react";

export default function Support() {
  return (
    <ProductPage
      category="Support"
      categoryColor="#14B8A6"
      title="Support"
      subtitle="Delight Every Customer"
      description="Deliver exceptional customer support with a modern helpdesk. Manage tickets, track SLAs, and empower your team to resolve issues faster."
      heroImage="/images/modules/support_hero_generated.webp"
      heroImageAlt="Support Module Dashboard"
      features={[
        {
          icon: Ticket,
          title: "Ticket Management",
          description:
            "Unified inbox for all support channels with smart routing and prioritization.",
        },
        {
          icon: Clock,
          title: "SLA Tracking",
          description:
            "Define and track service level agreements with automated escalations.",
        },
        {
          icon: MessageSquare,
          title: "Multi-Channel",
          description:
            "Email, chat, phone, and social media support in one unified platform.",
        },
        {
          icon: Headphones,
          title: "Agent Tools",
          description:
            "Canned responses, collision detection, and customer context at a glance.",
        },
        {
          icon: Target,
          title: "Customer Portal",
          description:
            "Self-service portal for customers to submit and track their tickets.",
        },
      ]}
      benefits={[
        "Faster resolution times",
        "Customer satisfaction tracking",
        "Knowledge base integration",
        "Automation rules",
        "Team performance metrics",
        "Mobile support app",
      ]}
      integrations={[
        "ERPNext Core",
        "CRM Module",
        "Wiki Module",
        "Email",
        "Slack",
        "Phone Systems",
      ]}
      prevModule={{ name: "Wiki", href: "/tools/wiki" }}
      nextModule={undefined}
      ctaTitle="Support Done Right"
      ctaDescription="Give your support team the tools to deliver exceptional service."
    />
  );
}
