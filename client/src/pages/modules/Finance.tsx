import ProductPage from "@/components/ProductPage";
import {
  Calculator,
  CreditCard,
  FileText,
  PiggyBank,
  TrendingUp,
} from "lucide-react";

export default function Finance() {
  return (
    <ProductPage
      category="Finance"
      categoryColor="#10B981"
      title="Finance"
      subtitle="Complete Financial Control"
      description="Manage your entire financial operations from a single platform. From general ledger to accounts payable and receivable, get real-time visibility into your financial health with powerful reporting and analytics."
      heroImage="/images/modules/finance_hero.png"
      heroImageAlt="Finance Module Dashboard"
      heroVideo="/videos/modules/finance_demo.mp4"
      featuresImage="/images/modules/finance_features_generated.webp"
      features={[
        {
          icon: FileText,
          title: "General Ledger",
          description:
            "Complete chart of accounts, journal entries, and trial balance with multi-currency support.",
        },
        {
          icon: CreditCard,
          title: "Accounts Payable",
          description:
            "Vendor management, bill processing, payment scheduling, and automated reminders.",
        },
        {
          icon: PiggyBank,
          title: "Accounts Receivable",
          description:
            "Customer invoicing, payment tracking, aging reports, and collection workflows.",
        },
        {
          icon: TrendingUp,
          title: "Financial Reporting",
          description:
            "P&L statements, balance sheets, cash flow reports, and custom financial dashboards.",
        },
        {
          icon: Calculator,
          title: "Budgeting & Forecasting",
          description:
            "Budget planning, variance analysis, and AI-powered financial forecasting.",
        },
      ]}
      benefits={[
        "Real-time financial visibility",
        "Automated reconciliation",
        "Multi-currency support",
        "Audit trail for compliance",
        "Custom report builder",
        "Bank feed integration",
      ]}
      integrations={[
        "ERPNext Core",
        "Banking APIs",
        "Payment Gateways",
        "Tax Systems",
        "Sage ERP",
        "QuickBooks",
      ]}
      prevModule={undefined}
      nextModule={{ name: "HR", href: "/modules/hr" }}
      ctaTitle="Take Control of Your Finances"
      ctaDescription="Get real-time visibility into your financial health with powerful reporting and analytics."
    />
  );
}
