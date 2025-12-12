import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function WebPageManagementPage() {
  return (
    <ComingSoonPage
      moduleName="Web Page Management"
      description="Create and manage website pages. Edit content, SEO settings, and page layouts."
      suggestedLinks={[
        { label: "Website Dashboard", href: "/website" },
        { label: "Blog Posts", href: "/website/blog" },
        { label: "Web Forms", href: "/website/form" },
      ]}
    />
  );
}

