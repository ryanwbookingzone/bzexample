import ProductPage from "@/components/ProductPage";
import {
  Calendar,
  Clock,
  Star,
  Users,
  Wallet,
} from "lucide-react";

export default function HR() {
  return (
    <ProductPage
      category="HR"
      categoryColor="#3B82F6"
      title="Human Resources"
      subtitle="People Operations, Simplified"
      description="Streamline your entire HR operations from recruitment to retirement. Manage employee data, payroll, attendance, and performance reviews in one unified platform designed for modern workplaces."
      heroImage="/images/modules/hr_hero.png"
      heroImageAlt="HR Module Dashboard"
      heroVideo="/videos/modules/hr_demo.mp4"
      featuresImage="/images/modules/hr_features_generated.webp"
      features={[
        {
          icon: Users,
          title: "Employee Directory",
          description:
            "Complete employee profiles with org charts, documents, and contact information.",
        },
        {
          icon: Wallet,
          title: "Payroll",
          description:
            "Automated salary processing, tax calculations, and direct deposit integration.",
        },
        {
          icon: Clock,
          title: "Attendance",
          description:
            "Real-time attendance tracking with biometric integration and mobile check-in.",
        },
        {
          icon: Calendar,
          title: "Leave Management",
          description:
            "Leave requests, approvals, balance tracking, and holiday calendar management.",
        },
        {
          icon: Star,
          title: "Performance Reviews",
          description:
            "360° feedback, goal tracking, competency assessments, and development plans.",
        },
      ]}
      benefits={[
        "Self-service employee portal",
        "Automated onboarding workflows",
        "Compliance management",
        "Mobile-first experience",
        "Custom approval workflows",
        "Integration with payroll providers",
      ]}
      poweredBy="Frappe HRMS"
      integrations={[
        "ERPNext Core",
        "Biometric Systems",
        "Payroll Providers",
        "Background Check APIs",
        "Benefits Platforms",
        "Learning Management",
      ]}
      prevModule={{ name: "Finance", href: "/modules/finance" }}
      nextModule={{ name: "Inventory", href: "/modules/inventory" }}
      ctaTitle="Empower Your People"
      ctaDescription="Give your HR team the tools they need to support and grow your workforce."
    />
  );
}
