import ProductPage from "@/components/ProductPage";
import {
  BarChart3,
  Filter,
  LineChart,
  PieChart,
  Users,
} from "lucide-react";

export default function Analytics() {
  return (
    <ProductPage
      category="Analytics"
      categoryColor="#0EA5E9"
      title="Analytics"
      subtitle="Data-Driven Decisions"
      description="Understand your business like never before. From user behavior to conversion funnels, get the insights you need to make smarter decisions and grow faster."
      heroImage="/images/modules/analytics_hero_generated.webp"
      heroImageAlt="Analytics Module Dashboard"
      features={[
        {
          icon: LineChart,
          title: "Trends & Metrics",
          description:
            "Track key metrics over time with customizable dashboards and real-time updates.",
        },
        {
          icon: Filter,
          title: "Funnels",
          description:
            "Visualize conversion paths and identify drop-off points to optimize user journeys.",
        },
        {
          icon: Users,
          title: "Cohort Analysis",
          description:
            "Understand user retention and behavior patterns across different segments.",
        },
        {
          icon: PieChart,
          title: "Custom Reports",
          description:
            "Build and share custom reports with drag-and-drop chart builders.",
        },
        {
          icon: BarChart3,
          title: "Business Intelligence",
          description:
            "Connect all your data sources for unified business intelligence.",
        },
      ]}
      benefits={[
        "Real-time dashboards",
        "Privacy-first analytics",
        "Custom event tracking",
        "User session recordings",
        "A/B testing",
        "SQL access",
      ]}
      poweredBy="PostHog"
      integrations={[
        "ERPNext Core",
        "All Modules",
        "Web Apps",
        "Mobile Apps",
        "Data Warehouses",
        "BI Tools",
      ]}
      prevModule={{ name: "AI Engine", href: "/tools/ai" }}
      nextModule={{ name: "Docs", href: "/tools/docs" }}
      ctaTitle="Know Your Numbers"
      ctaDescription="Get the insights you need to make smarter business decisions."
    />
  );
}
