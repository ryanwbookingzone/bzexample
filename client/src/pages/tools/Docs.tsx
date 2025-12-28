import ProductPage from "@/components/ProductPage";
import {
  FileText,
  History,
  MessageSquare,
  Share2,
  Users,
} from "lucide-react";

export default function Docs() {
  return (
    <ProductPage
      category="Docs"
      categoryColor="#4F46E5"
      title="Docs"
      subtitle="Write Together, In Real-Time"
      description="Create, collaborate, and share documents with your team in real-time. From proposals to SOPs, build a library of living documents that keep everyone aligned."
      heroImage="/images/modules/docs_hero_generated.webp"
      heroImageAlt="Docs Module Dashboard"
      features={[
        {
          icon: FileText,
          title: "Rich Text Editor",
          description:
            "Beautiful documents with formatting, tables, images, embeds, and code blocks.",
        },
        {
          icon: Users,
          title: "Real-Time Collaboration",
          description:
            "See teammates editing live with presence indicators and cursor tracking.",
        },
        {
          icon: MessageSquare,
          title: "Comments & Threads",
          description:
            "Inline comments, @mentions, and threaded discussions for feedback.",
        },
        {
          icon: History,
          title: "Version History",
          description:
            "Full revision history with the ability to restore any previous version.",
        },
        {
          icon: Share2,
          title: "Sharing & Permissions",
          description:
            "Granular access controls with public links, team sharing, and guest access.",
        },
      ]}
      benefits={[
        "Replace Google Docs",
        "Templates library",
        "Offline support",
        "Export to PDF/Word",
        "Search everything",
        "Organized workspaces",
      ]}
      integrations={[
        "ERPNext Core",
        "Wiki Module",
        "Projects",
        "Email",
        "Slack",
        "Cloud Storage",
      ]}
      prevModule={{ name: "Analytics", href: "/tools/analytics" }}
      nextModule={{ name: "Sheets", href: "/tools/sheets" }}
      ctaTitle="Write Better, Together"
      ctaDescription="Give your team a modern document collaboration platform."
    />
  );
}
