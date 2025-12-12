import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function JobCardPage() {
  return (
    <ComingSoonPage
      moduleName="Job Card"
      description="Track individual manufacturing operations. Record time, materials consumed, and quality checks."
      suggestedLinks={[
        { label: "Manufacturing Dashboard", href: "/manufacturing" },
        { label: "Work Orders", href: "/manufacturing/work-order" },
        { label: "Quality Inspection", href: "/quality/inspection" },
      ]}
    />
  );
}

