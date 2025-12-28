import ProductPage from "@/components/ProductPage";
import {
  BarChart3,
  Mail,
  Phone,
  Target,
  Users,
} from "lucide-react";

export default function CRM() {
  return (
    <ProductPage
      category="CRM"
      categoryColor="#4F46E5"
      title="CRM"
      subtitle="Close More Deals, Faster"
      description="Manage your entire sales pipeline from lead to close. Track deals, automate follow-ups, and get complete visibility into your sales performance with a CRM built for modern teams."
      heroImage="/images/modules/crm_hero_generated.webp"
      heroImageAlt="CRM Module Dashboard"
      features={[
        {
          icon: Target,
          title: "Pipeline Management",
          description:
            "Visual Kanban boards to track deals through every stage with drag-and-drop ease.",
        },
        {
          icon: Users,
          title: "Contact Management",
          description:
            "Complete customer profiles with interaction history, notes, and relationship mapping.",
        },
        {
          icon: Phone,
          title: "Activity Tracking",
          description:
            "Log calls, meetings, and tasks. Get reminders and never miss a follow-up.",
        },
        {
          icon: Mail,
          title: "Email Integration",
          description:
            "Two-way email sync, templates, and automated sequences for outreach.",
        },
        {
          icon: BarChart3,
          title: "Sales Analytics",
          description:
            "Pipeline value, conversion rates, forecasting, and team performance dashboards.",
        },
      ]}
      benefits={[
        "360° customer view",
        "Automated lead scoring",
        "Deal forecasting",
        "Team collaboration",
        "Mobile CRM app",
        "Custom fields & workflows",
      ]}
      poweredBy="Frappe CRM"
      integrations={[
        "ERPNext Core",
        "Email Providers",
        "Calendar Apps",
        "Phone Systems",
        "Marketing Automation",
        "Support Desk",
      ]}
      prevModule={{ name: "Membership", href: "/industry/membership" }}
      nextModule={{ name: "Schedule", href: "/tools/schedule" }}
      ctaTitle="Win More Deals"
      ctaDescription="Give your sales team the tools they need to close more business."
    />
  );
}
