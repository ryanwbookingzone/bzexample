import ProductPage from "@/components/ProductPage";
import {
  CheckSquare,
  Clock,
  Flag,
  GanttChart,
  Users,
} from "lucide-react";

export default function Projects() {
  return (
    <ProductPage
      category="Projects"
      categoryColor="#8B5CF6"
      title="Projects"
      subtitle="Ship Projects On Time"
      description="Plan, track, and deliver projects with confidence. From Kanban boards to Gantt charts, get the visibility and collaboration tools your team needs to ship on time, every time."
      heroImage="/images/modules/projects_hero.png"
      heroImageAlt="Projects Module Dashboard"
      heroVideo="/videos/modules/projects_demo.mp4"
      featuresImage="/images/modules/projects_features_generated.webp"
      features={[
        {
          icon: CheckSquare,
          title: "Task Management",
          description:
            "Organize work with boards, lists, and cards. Assign tasks, set priorities, and track progress.",
        },
        {
          icon: Clock,
          title: "Time Tracking",
          description:
            "Track billable hours and productivity with automatic timers and manual time entries.",
        },
        {
          icon: GanttChart,
          title: "Gantt Charts",
          description:
            "Visualize project timelines and dependencies with interactive Gantt chart views.",
        },
        {
          icon: Users,
          title: "Team Collaboration",
          description:
            "Real-time updates, comments, @mentions, and file sharing for seamless teamwork.",
        },
        {
          icon: Flag,
          title: "Milestones",
          description:
            "Track key deliverables and deadlines with milestone markers and progress tracking.",
        },
      ]}
      benefits={[
        "Visual project planning",
        "Resource allocation",
        "Budget tracking",
        "Client collaboration",
        "Sprint planning",
        "Custom workflows",
      ]}
      poweredBy="Plane"
      integrations={[
        "ERPNext Core",
        "GitHub",
        "GitLab",
        "Slack",
        "Calendar Apps",
        "Time Tracking Tools",
      ]}
      prevModule={{ name: "Inventory", href: "/modules/inventory" }}
      nextModule={{ name: "Assets", href: "/modules/assets" }}
      ctaTitle="Deliver Projects On Time"
      ctaDescription="Give your team the tools they need to plan, track, and ship with confidence."
    />
  );
}
