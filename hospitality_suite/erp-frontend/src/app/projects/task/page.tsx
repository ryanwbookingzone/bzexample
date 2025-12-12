import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function TaskPage() {
  return (
    <ComingSoonPage
      moduleName="Task Management"
      description="Create and assign tasks. Track progress, priorities, and deadlines."
      suggestedLinks={[
        { label: "Projects Dashboard", href: "/projects" },
        { label: "All Tasks", href: "/tasks" },
        { label: "Project List", href: "/projects/project" },
      ]}
    />
  );
}

