import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function QualityReviewPage() {
  return (
    <ComingSoonPage
      moduleName="Quality Review"
      description="Conduct management reviews of quality performance. Analyze trends and initiate corrective actions."
      suggestedLinks={[
        { label: "Quality Dashboard", href: "/quality" },
        { label: "Quality Goal", href: "/quality/goal" },
        { label: "Quality Inspection", href: "/quality/inspection" },
      ]}
    />
  );
}

