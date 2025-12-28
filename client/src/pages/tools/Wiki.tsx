import ProductPage from "@/components/ProductPage";
import {
  BookOpen,
  FolderTree,
  Lightbulb,
  Search,
  Users,
} from "lucide-react";

export default function Wiki() {
  return (
    <ProductPage
      category="Wiki"
      categoryColor="#6366F1"
      title="Wiki"
      subtitle="Knowledge at Your Fingertips"
      description="Build a beautiful knowledge base for your team. From onboarding docs to product guides, create a single source of truth that keeps everyone informed."
      heroImage="/images/modules/wiki_hero_generated.webp"
      heroImageAlt="Wiki Module Dashboard"
      features={[
        {
          icon: FolderTree,
          title: "Organized Collections",
          description:
            "Organize knowledge into nested collections with drag-and-drop hierarchy.",
        },
        {
          icon: BookOpen,
          title: "Rich Documentation",
          description:
            "Beautiful pages with markdown, embeds, tables, and code syntax highlighting.",
        },
        {
          icon: Search,
          title: "Instant Search",
          description:
            "Find anything instantly with full-text search across all documents.",
        },
        {
          icon: Users,
          title: "Team Collaboration",
          description:
            "Collaborative editing, comments, and change notifications.",
        },
        {
          icon: Lightbulb,
          title: "AI-Powered",
          description:
            "Ask questions and get answers from your knowledge base using AI.",
        },
      ]}
      benefits={[
        "Single source of truth",
        "Onboarding made easy",
        "Public & private docs",
        "Slack integration",
        "API access",
        "Custom branding",
      ]}
      poweredBy="Outline"
      integrations={[
        "ERPNext Core",
        "Slack",
        "SSO/SAML",
        "Google Workspace",
        "GitHub",
        "AI Engine",
      ]}
      prevModule={{ name: "Sheets", href: "/tools/sheets" }}
      nextModule={{ name: "Support", href: "/tools/support" }}
      ctaTitle="Build Your Knowledge Base"
      ctaDescription="Create a single source of truth for your entire organization."
    />
  );
}
