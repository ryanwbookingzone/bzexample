import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function WebFormPage() {
  return (
    <ComingSoonPage
      moduleName="Web Form Builder"
      description="Design and deploy web forms for lead capture, surveys, and feedback. Track submissions."
      suggestedLinks={[
        { label: "Website Dashboard", href: "/website" },
        { label: "Web Pages", href: "/website/page" },
        { label: "Leads", href: "/crm/lead" },
      ]}
    />
  );
}

