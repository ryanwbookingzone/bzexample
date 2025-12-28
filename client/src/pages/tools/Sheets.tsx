import ProductPage from "@/components/ProductPage";
import {
  BarChart3,
  Calculator,
  Database,
  Filter,
  Table,
} from "lucide-react";

export default function Sheets() {
  return (
    <ProductPage
      category="Sheets"
      categoryColor="#10B981"
      title="Sheets"
      subtitle="Spreadsheets, Supercharged"
      description="Powerful spreadsheets that connect to your data. Build models, analyze data, and create reports with familiar spreadsheet tools enhanced for the modern workplace."
      heroImage="/images/modules/sheets_hero_generated.webp"
      heroImageAlt="Sheets Module Dashboard"
      features={[
        {
          icon: Table,
          title: "Spreadsheet Interface",
          description:
            "Familiar rows and columns with all the formulas and formatting you expect.",
        },
        {
          icon: Calculator,
          title: "Powerful Formulas",
          description:
            "Full formula support including VLOOKUP, SUMIF, pivot tables, and custom functions.",
        },
        {
          icon: Database,
          title: "Data Connections",
          description:
            "Pull live data from ERPNext, databases, and APIs directly into your sheets.",
        },
        {
          icon: BarChart3,
          title: "Charts & Visualizations",
          description:
            "Create charts, graphs, and dashboards from your spreadsheet data.",
        },
        {
          icon: Filter,
          title: "Filtering & Sorting",
          description:
            "Advanced filtering, sorting, and conditional formatting for data analysis.",
        },
      ]}
      benefits={[
        "Replace Google Sheets",
        "Real-time collaboration",
        "Import/Export Excel",
        "Template library",
        "Automation triggers",
        "API access",
      ]}
      integrations={[
        "ERPNext Core",
        "Finance Module",
        "Analytics",
        "External Databases",
        "CSV/Excel",
        "APIs",
      ]}
      prevModule={{ name: "Docs", href: "/tools/docs" }}
      nextModule={{ name: "Wiki", href: "/tools/wiki" }}
      ctaTitle="Crunch the Numbers"
      ctaDescription="Get spreadsheets that connect to your business data."
    />
  );
}
