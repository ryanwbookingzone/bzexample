import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function TimesheetPage() {
  return (
    <ComingSoonPage
      moduleName="Timesheet"
      description="Track time spent on projects and tasks. Record billable and non-billable hours."
      suggestedLinks={[
        { label: "Projects Dashboard", href: "/projects" },
        { label: "Project List", href: "/projects/project" },
        { label: "Payroll", href: "/payroll" },
      ]}
    />
  );
}

