import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function ProjectPage() {
  return (
    <ComingSoonPage
      moduleName="Project Management"
      description="Create and manage projects. Track budgets, milestones, and deliverables."
      suggestedLinks={[
        { label: "Projects Dashboard", href: "/projects" },
        { label: "Tasks", href: "/tasks" },
        { label: "Timesheet", href: "/projects/timesheet" },
      ]}
    />
  );
}

