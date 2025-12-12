import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function SLAPage() {
  return (
    <ComingSoonPage
      moduleName="Service Level Agreement"
      description="Define and manage SLAs for support tickets. Monitor compliance and response times."
      suggestedLinks={[
        { label: "Support Dashboard", href: "/support" },
        { label: "Issues", href: "/support/issue" },
      ]}
    />
  );
}

