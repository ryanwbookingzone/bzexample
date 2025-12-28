import DocPage from "@/components/DocPage";
import { Database } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="space-y-4">
        <p>
          <strong>ERPNext</strong> is the core foundation of the BookingZone SuperERP. It serves as the single source of truth for all business data, providing the master data layer that all other systems synchronize with.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <h4 className="font-semibold text-foreground mb-1">100% Open Source</h4>
            <p className="text-sm text-muted-foreground">MIT licensed, fully customizable</p>
          </div>
          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <h4 className="font-semibold text-foreground mb-1">Frappe Framework</h4>
            <p className="text-sm text-muted-foreground">Python + JavaScript full-stack</p>
          </div>
          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <h4 className="font-semibold text-foreground mb-1">Frappe Cloud</h4>
            <p className="text-sm text-muted-foreground">Managed hosting at bzone.v.erpnext.com</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "role",
    title: "Role in SuperERP",
    content: (
      <div className="space-y-4">
        <p>
          ERPNext serves as the <strong>Single Source of Truth (SSOT)</strong> for all master data:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Data Type</th>
                <th className="text-left py-3 px-4 font-semibold">ERPNext DocType</th>
                <th className="text-left py-3 px-4 font-semibold">Syncs To</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Customers</td>
                <td className="py-3 px-4 font-mono text-primary">Customer</td>
                <td className="py-3 px-4">Supabase, Saleor, Keycloak, Listmonk</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Products</td>
                <td className="py-3 px-4 font-mono text-primary">Item</td>
                <td className="py-3 px-4">Supabase, Saleor</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Orders</td>
                <td className="py-3 px-4 font-mono text-primary">Sales Order</td>
                <td className="py-3 px-4">Supabase (real-time)</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Employees</td>
                <td className="py-3 px-4 font-mono text-primary">Employee</td>
                <td className="py-3 px-4">Keycloak, HRMS</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Leads</td>
                <td className="py-3 px-4 font-mono text-primary">Lead</td>
                <td className="py-3 px-4">Supabase, CRM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "custom-doctypes",
    title: "Custom DocTypes",
    content: (
      <div className="space-y-4">
        <p>
          The BookingZone SuperERP extends ERPNext with 90+ custom DocTypes for industry-specific operations:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🎬 Cinema</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>BZ Movie, BZ Showing, Cinema Screen</li>
              <li>Movie Showtime, Movie Ticket</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🎮 Entertainment</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Arcade Machine, Bowling Lane</li>
              <li>Escape Room, Go Kart, Laser Tag Arena</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🏨 Hospitality</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Hotel Reservation, Hotel Room, Room Type</li>
              <li>Guest, Guest Folio, Housekeeping Task</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🍽️ Food & Beverage</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Menu Item, Recipe, Kitchen Order</li>
              <li>Restaurant Table, Table Reservation</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🎫 Game Cards</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Game Card, Game Card Transaction</li>
              <li>Card Type, Ticket Redemption</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🏆 Membership</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Membership, Membership Tier</li>
              <li>Loyalty Reward, Points Transaction</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "api",
    title: "API Integration",
    content: (
      <div className="space-y-4">
        <p>
          ERPNext exposes a comprehensive REST API for integration with other SuperERP components:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`# Authentication
curl -X POST https://bzone.v.erpnext.com/api/method/frappe.auth.get_logged_user \\
  -H "Authorization: token api_key:api_secret"

# Get Document
curl https://bzone.v.erpnext.com/api/resource/Customer/CUST-00001 \\
  -H "Authorization: token api_key:api_secret"

# Create Document
curl -X POST https://bzone.v.erpnext.com/api/resource/Lead \\
  -H "Authorization: token api_key:api_secret" \\
  -H "Content-Type: application/json" \\
  -d '{
    "lead_name": "John Doe",
    "company_name": "Acme Corp",
    "email_id": "john@acme.com"
  }'

# Run Server Script
curl -X POST https://bzone.v.erpnext.com/api/method/custom_app.api.qualify_lead \\
  -H "Authorization: token api_key:api_secret" \\
  -d '{"lead_name": "LEAD-00001"}'`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "webhooks",
    title: "Webhooks",
    content: (
      <div className="space-y-4">
        <p>
          ERPNext sends webhooks to n8n when documents are created, updated, or deleted:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">DocType</th>
                <th className="text-left py-3 px-4 font-semibold">Events</th>
                <th className="text-left py-3 px-4 font-semibold">n8n Workflow</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono">Customer</td>
                <td className="py-3 px-4">on_update, after_insert</td>
                <td className="py-3 px-4">Customer Sync</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono">Lead</td>
                <td className="py-3 px-4">after_insert</td>
                <td className="py-3 px-4">Lead Qualification</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono">Sales Order</td>
                <td className="py-3 px-4">on_submit</td>
                <td className="py-3 px-4">Order Processing</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono">Item</td>
                <td className="py-3 px-4">on_update</td>
                <td className="py-3 px-4">Product Sync</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "deployment",
    title: "Deployment",
    content: (
      <div className="space-y-4">
        <p>
          The BookingZone ERPNext instance is deployed on Frappe Cloud:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>URL:</strong> <code>https://bzone.v.erpnext.com</code></li>
          <li><strong>Version:</strong> ERPNext v15.43.2, Frappe v15.53.1</li>
          <li><strong>Apps:</strong> ERPNext, HRMS, Hospitality, Custom BookingZone App</li>
          <li><strong>Database:</strong> MariaDB (managed by Frappe Cloud)</li>
          <li><strong>File Storage:</strong> S3-compatible object storage</li>
        </ul>
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 mt-4">
          <p className="text-sm">
            <strong>Note:</strong> All custom development is pushed to Frappe Cloud via GitHub integration. Changes are deployed automatically on merge to the main branch.
          </p>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Overview" },
  { id: "role", title: "Role in SuperERP" },
  { id: "custom-doctypes", title: "Custom DocTypes" },
  { id: "api", title: "API Integration" },
  { id: "webhooks", title: "Webhooks" },
  { id: "deployment", title: "Deployment" },
];

const relatedDocs = [
  { title: "Architecture", href: "/docs/blueprint/architecture", description: "System architecture" },
  { title: "Data Flow", href: "/docs/blueprint/data-flow", description: "Data synchronization" },
  { title: "n8n Automation", href: "/docs/integrations/n8n", description: "Workflow automation" },
];

export default function ERPNext() {
  return (
    <DocPage
      category="Core Infrastructure"
      categoryColor="#3B82F6"
      title="ERPNext"
      description="The core ERP platform serving as the single source of truth for all business data in the SuperERP."
      icon={Database}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "n8n Automation", href: "/docs/integrations/n8n" }}
      nextDoc={{ name: "Supabase", href: "/docs/integrations/supabase" }}
      githubUrl="https://github.com/frappe/erpnext"
      apiDocsUrl="https://frappeframework.com/docs"
    />
  );
}
