import DocPage from "@/components/DocPage";
import { Database } from "lucide-react";

const sections = [
  {
    id: "data-principles",
    title: "Data Principles",
    content: (
      <div className="space-y-4">
        <p>
          The SuperERP follows strict data governance principles to ensure consistency, integrity, and real-time synchronization across all integrated tools:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Single Source of Truth:</strong> ERPNext is the authoritative source for all business data</li>
          <li><strong>Event-Driven Sync:</strong> Changes propagate via webhooks and event streams, not polling</li>
          <li><strong>Idempotent Operations:</strong> All sync operations can be safely retried without side effects</li>
          <li><strong>Audit Trail:</strong> Every data change is logged with user, timestamp, and before/after values</li>
          <li><strong>Eventual Consistency:</strong> Systems may be temporarily out of sync but will converge</li>
        </ul>
      </div>
    ),
  },
  {
    id: "core-doctypes",
    title: "Core DocTypes (ERPNext)",
    content: (
      <div className="space-y-4">
        <p>
          ERPNext serves as the master data repository. Key DocTypes that other systems reference:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">DocType</th>
                <th className="text-left py-3 px-4 font-semibold">Purpose</th>
                <th className="text-left py-3 px-4 font-semibold">Syncs To</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">Customer</td>
                <td className="py-3 px-4">Customer master data</td>
                <td className="py-3 px-4">CRM, Saleor, Helpdesk, Listmonk</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">Item</td>
                <td className="py-3 px-4">Products and services</td>
                <td className="py-3 px-4">Saleor, POS, Inventory</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">Sales Order</td>
                <td className="py-3 px-4">Customer orders</td>
                <td className="py-3 px-4">Finance (GL), Inventory, Saleor</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">Employee</td>
                <td className="py-3 px-4">Staff records</td>
                <td className="py-3 px-4">HR, Keycloak, Cal.com</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">Project</td>
                <td className="py-3 px-4">Project management</td>
                <td className="py-3 px-4">Plane, Finance (costing)</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">Journal Entry</td>
                <td className="py-3 px-4">Financial transactions</td>
                <td className="py-3 px-4">General Ledger, Reports</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "sync-patterns",
    title: "Synchronization Patterns",
    content: (
      <div className="space-y-6">
        <div className="p-4 rounded-lg border border-border/50">
          <h4 className="font-semibold text-foreground mb-2">Pattern 1: Webhook Push</h4>
          <p className="text-sm text-muted-foreground mb-3">
            ERPNext triggers webhooks on document events (create, update, delete). n8n receives and routes to target systems.
          </p>
          <div className="bg-secondary/50 p-3 rounded text-sm font-mono">
            ERPNext → Webhook → n8n → [Supabase, Saleor, Keycloak, ...]
          </div>
        </div>
        
        <div className="p-4 rounded-lg border border-border/50">
          <h4 className="font-semibold text-foreground mb-2">Pattern 2: Event Stream</h4>
          <p className="text-sm text-muted-foreground mb-3">
            Supabase real-time subscriptions push changes to the frontend instantly for live dashboards.
          </p>
          <div className="bg-secondary/50 p-3 rounded text-sm font-mono">
            Supabase (PostgreSQL) → Real-time Channel → React Frontend
          </div>
        </div>
        
        <div className="p-4 rounded-lg border border-border/50">
          <h4 className="font-semibold text-foreground mb-2">Pattern 3: Scheduled Batch</h4>
          <p className="text-sm text-muted-foreground mb-3">
            Nightly jobs reconcile data, generate reports, and push to external systems (e.g., Sage ERP).
          </p>
          <div className="bg-secondary/50 p-3 rounded text-sm font-mono">
            n8n (Cron) → ERPNext API → Transform → External ERP
          </div>
        </div>
        
        <div className="p-4 rounded-lg border border-border/50">
          <h4 className="font-semibold text-foreground mb-2">Pattern 4: AI-Triggered</h4>
          <p className="text-sm text-muted-foreground mb-3">
            CrewAI agents monitor data patterns and trigger actions based on business rules.
          </p>
          <div className="bg-secondary/50 p-3 rounded text-sm font-mono">
            Data Change → CrewAI Analysis → Decision → n8n Action
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "data-flows",
    title: "Key Data Flows",
    content: (
      <div className="space-y-6">
        <div className="p-4 rounded-lg border border-green-500/30 bg-green-500/5">
          <h4 className="font-semibold text-foreground mb-2">Lead → Customer → Order Flow</h4>
          <ol className="list-decimal pl-6 space-y-1 text-sm">
            <li>Lead captured via website form → CRM (Lead DocType)</li>
            <li>Sales rep qualifies lead → CRM (Opportunity)</li>
            <li>Meeting booked → Cal.com → CRM Activity</li>
            <li>Quote sent → ERPNext (Quotation)</li>
            <li>Order placed → ERPNext (Sales Order) → Saleor (if e-commerce)</li>
            <li>Invoice generated → Finance (Sales Invoice) → GL Entry</li>
            <li>Payment received → Finance (Payment Entry) → Bank Reconciliation</li>
          </ol>
        </div>
        
        <div className="p-4 rounded-lg border border-blue-500/30 bg-blue-500/5">
          <h4 className="font-semibold text-foreground mb-2">Support Ticket Flow</h4>
          <ol className="list-decimal pl-6 space-y-1 text-sm">
            <li>Customer submits ticket → Helpdesk (Issue DocType)</li>
            <li>Auto-assignment based on rules → Agent notified</li>
            <li>Agent responds → Email sent via Listmonk</li>
            <li>Resolution → Ticket closed → CSAT survey triggered</li>
            <li>Metrics → PostHog (support analytics)</li>
          </ol>
        </div>
        
        <div className="p-4 rounded-lg border border-purple-500/30 bg-purple-500/5">
          <h4 className="font-semibold text-foreground mb-2">Inventory Replenishment Flow</h4>
          <ol className="list-decimal pl-6 space-y-1 text-sm">
            <li>Stock level drops below reorder point → ERPNext trigger</li>
            <li>AI analyzes demand forecast → CrewAI recommendation</li>
            <li>Purchase Request created → ERPNext (Material Request)</li>
            <li>Approval workflow → Manager approves</li>
            <li>PO sent to supplier → ERPNext (Purchase Order)</li>
            <li>Receipt → Stock Entry → Inventory updated</li>
          </ol>
        </div>
      </div>
    ),
  },
  {
    id: "api-specs",
    title: "API Specifications",
    content: (
      <div className="space-y-4">
        <p>
          All integrations use standardized API patterns:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">System</th>
                <th className="text-left py-3 px-4 font-semibold">API Type</th>
                <th className="text-left py-3 px-4 font-semibold">Auth</th>
                <th className="text-left py-3 px-4 font-semibold">Base URL</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">ERPNext</td>
                <td className="py-3 px-4">REST</td>
                <td className="py-3 px-4">API Key + Secret</td>
                <td className="py-3 px-4 font-mono text-xs">/api/resource/</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Supabase</td>
                <td className="py-3 px-4">REST + Real-time</td>
                <td className="py-3 px-4">JWT (Keycloak)</td>
                <td className="py-3 px-4 font-mono text-xs">/rest/v1/</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Saleor</td>
                <td className="py-3 px-4">GraphQL</td>
                <td className="py-3 px-4">JWT</td>
                <td className="py-3 px-4 font-mono text-xs">/graphql/</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">n8n</td>
                <td className="py-3 px-4">REST + Webhooks</td>
                <td className="py-3 px-4">API Key</td>
                <td className="py-3 px-4 font-mono text-xs">/api/v1/</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Keycloak</td>
                <td className="py-3 px-4">OIDC</td>
                <td className="py-3 px-4">OAuth 2.0</td>
                <td className="py-3 px-4 font-mono text-xs">/realms/</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">PostHog</td>
                <td className="py-3 px-4">REST</td>
                <td className="py-3 px-4">Project API Key</td>
                <td className="py-3 px-4 font-mono text-xs">/api/</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "data-principles", title: "Data Principles" },
  { id: "core-doctypes", title: "Core DocTypes" },
  { id: "sync-patterns", title: "Synchronization Patterns" },
  { id: "data-flows", title: "Key Data Flows" },
  { id: "api-specs", title: "API Specifications" },
];

const relatedDocs = [
  { title: "Architecture", href: "/docs/blueprint/architecture", description: "System architecture overview" },
  { title: "n8n Automation", href: "/docs/integrations/n8n", description: "Workflow automation" },
  { title: "Supabase", href: "/docs/integrations/supabase", description: "Real-time database" },
  { title: "ERPNext", href: "/docs/integrations/erpnext", description: "Core ERP integration" },
];

export default function DataFlow() {
  return (
    <DocPage
      category="Blueprint"
      categoryColor="#6366F1"
      title="Data Flow"
      description="Data synchronization patterns, integration flows, and API specifications for the SuperERP platform."
      icon={Database}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "User Experience", href: "/docs/blueprint/ux" }}
      nextDoc={{ name: "Roadmap", href: "/docs/blueprint/roadmap" }}
    />
  );
}
