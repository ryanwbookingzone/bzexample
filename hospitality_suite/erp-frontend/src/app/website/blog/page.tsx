import { ComingSoonPage } from "@/components/features/coming-soon-page";

export default function BlogPostPage() {
  return (
    <ComingSoonPage
      moduleName="Blog Management"
      description="Create and publish blog posts. Manage categories, tags, and SEO for content marketing."
      suggestedLinks={[
        { label: "Website Dashboard", href: "/website" },
        { label: "Web Pages", href: "/website/page" },
        { label: "Marketing", href: "/marketing/campaigns" },
      ]}
    />
  );
}

