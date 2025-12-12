import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function QualityGoalPage() {
  return (
    <ComingSoonPage
      moduleName="Quality Goal"
      description="Define and track quality objectives. Monitor performance against quality targets."
      suggestedLinks={[
        { label: "Quality Dashboard", href: "/quality" },
        { label: "Quality Review", href: "/quality/review" },
      ]}
    />
  );
}

