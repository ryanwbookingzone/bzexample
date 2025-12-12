import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function ProjectAnalyticsPage() {
  return (
    <ComingSoonPage
      moduleName="Project Analytics"
      description="Analyze project performance, profitability, and resource utilization. Track against budgets."
      suggestedLinks={[
        { label: "Projects Dashboard", href: "/projects" },
        { label: "Analytics", href: "/analytics" },
        { label: "Reports", href: "/reports" },
      ]}
    />
  );
}

