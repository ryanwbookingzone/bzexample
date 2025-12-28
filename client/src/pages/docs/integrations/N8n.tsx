import DocPage from "@/components/DocPage";
import { Workflow } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="space-y-4">
        <p>
          <strong>n8n</strong> is the central automation hub of the SuperERP, orchestrating data flows between all integrated systems. It provides a visual workflow builder for creating complex automations without code.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
            <h4 className="font-semibold text-foreground mb-1">400+ Integrations</h4>
            <p className="text-sm text-muted-foreground">Pre-built connectors for popular services</p>
          </div>
          <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
            <h4 className="font-semibold text-foreground mb-1">Visual Builder</h4>
            <p className="text-sm text-muted-foreground">Drag-and-drop workflow creation</p>
          </div>
          <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
            <h4 className="font-semibold text-foreground mb-1">Self-Hosted</h4>
            <p className="text-sm text-muted-foreground">Full control over data and execution</p>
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
          n8n serves as the "nervous system" of the SuperERP, handling:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Event Routing:</strong> Receives webhooks from ERPNext and routes to appropriate systems</li>
          <li><strong>Data Transformation:</strong> Converts data formats between different systems</li>
          <li><strong>Orchestration:</strong> Coordinates multi-step processes across services</li>
          <li><strong>Scheduling:</strong> Runs periodic tasks like nightly syncs and report generation</li>
          <li><strong>Error Handling:</strong> Retries failed operations and alerts on persistent failures</li>
        </ul>
        <div className="p-4 bg-secondary/50 rounded-lg mt-4">
          <pre className="text-sm overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────┐
│                      n8n Automation Hub                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   ERPNext ──webhook──► n8n ──► Supabase (real-time cache)   │
│                         │                                    │
│                         ├──► Keycloak (user sync)           │
│                         │                                    │
│                         ├──► Saleor (product sync)          │
│                         │                                    │
│                         ├──► CrewAI (AI triggers)           │
│                         │                                    │
│                         ├──► Listmonk (email campaigns)     │
│                         │                                    │
│                         └──► PostHog (analytics events)     │
│                                                              │
└─────────────────────────────────────────────────────────────┘`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "workflows",
    title: "Key Workflows",
    content: (
      <div className="space-y-6">
        <div className="p-4 rounded-lg border border-green-500/30 bg-green-500/5">
          <h4 className="font-semibold text-foreground mb-2">Customer Sync Workflow</h4>
          <p className="text-sm text-muted-foreground mb-2">
            Syncs customer data from ERPNext to all downstream systems when a customer is created or updated.
          </p>
          <div className="text-xs bg-secondary/50 p-2 rounded font-mono">
            Trigger: ERPNext Webhook (Customer) → Transform → [Supabase, Saleor, Listmonk, Keycloak]
          </div>
        </div>
        
        <div className="p-4 rounded-lg border border-blue-500/30 bg-blue-500/5">
          <h4 className="font-semibold text-foreground mb-2">Order Processing Workflow</h4>
          <p className="text-sm text-muted-foreground mb-2">
            Handles the full order lifecycle from creation to fulfillment.
          </p>
          <div className="text-xs bg-secondary/50 p-2 rounded font-mono">
            Trigger: Sales Order Created → Inventory Check → Payment Verification → Fulfillment → Notification
          </div>
        </div>
        
        <div className="p-4 rounded-lg border border-purple-500/30 bg-purple-500/5">
          <h4 className="font-semibold text-foreground mb-2">AI Agent Trigger Workflow</h4>
          <p className="text-sm text-muted-foreground mb-2">
            Routes events to appropriate AI agents based on event type and context.
          </p>
          <div className="text-xs bg-secondary/50 p-2 rounded font-mono">
            Trigger: New Lead → CrewAI (Sales Agent) → Lead Qualification → CRM Update
          </div>
        </div>
        
        <div className="p-4 rounded-lg border border-orange-500/30 bg-orange-500/5">
          <h4 className="font-semibold text-foreground mb-2">Nightly Reconciliation</h4>
          <p className="text-sm text-muted-foreground mb-2">
            Scheduled job that reconciles data across all systems and generates reports.
          </p>
          <div className="text-xs bg-secondary/50 p-2 rounded font-mono">
            Trigger: Cron (2:00 AM) → Fetch All Sources → Compare → Fix Discrepancies → Report
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "nodes",
    title: "Custom Nodes",
    content: (
      <div className="space-y-4">
        <p>
          The SuperERP includes custom n8n nodes for deep integration:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Node</th>
                <th className="text-left py-3 px-4 font-semibold">Operations</th>
                <th className="text-left py-3 px-4 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">ERPNext</td>
                <td className="py-3 px-4">CRUD, Search, Run Method</td>
                <td className="py-3 px-4">Full ERPNext API access</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">CrewAI</td>
                <td className="py-3 px-4">Run Crew, Get Status</td>
                <td className="py-3 px-4">Trigger AI agent crews</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">LangGraph</td>
                <td className="py-3 px-4">Execute Graph, Resume</td>
                <td className="py-3 px-4">Run stateful AI workflows</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">BookingZone</td>
                <td className="py-3 px-4">Cinema, Entertainment, Hospitality</td>
                <td className="py-3 px-4">Industry-specific operations</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "example",
    title: "Example Workflow",
    content: (
      <div className="space-y-4">
        <p>
          Example n8n workflow JSON for the Lead Qualification workflow:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`{
  "name": "Lead Qualification",
  "nodes": [
    {
      "name": "ERPNext Webhook",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "path": "lead-created",
        "httpMethod": "POST"
      }
    },
    {
      "name": "Extract Lead Data",
      "type": "n8n-nodes-base.set",
      "parameters": {
        "values": {
          "lead_name": "={{ $json.data.lead_name }}",
          "company": "={{ $json.data.company_name }}",
          "email": "={{ $json.data.email_id }}"
        }
      }
    },
    {
      "name": "CrewAI Qualification",
      "type": "n8n-nodes-crewai.crewai",
      "parameters": {
        "operation": "runCrew",
        "crewId": "sales-qualification",
        "inputs": {
          "lead_data": "={{ $json }}"
        }
      }
    },
    {
      "name": "Update ERPNext Lead",
      "type": "n8n-nodes-erpnext.erpnext",
      "parameters": {
        "operation": "update",
        "doctype": "Lead",
        "name": "={{ $json.lead_name }}",
        "data": {
          "lead_score": "={{ $json.score }}",
          "qualification_notes": "={{ $json.analysis }}"
        }
      }
    },
    {
      "name": "Notify Sales Rep",
      "type": "n8n-nodes-base.slack",
      "parameters": {
        "channel": "#sales-leads",
        "message": "New qualified lead: {{ $json.lead_name }} (Score: {{ $json.score }})"
      }
    }
  ],
  "connections": {
    "ERPNext Webhook": { "main": [["Extract Lead Data"]] },
    "Extract Lead Data": { "main": [["CrewAI Qualification"]] },
    "CrewAI Qualification": { "main": [["Update ERPNext Lead"]] },
    "Update ERPNext Lead": { "main": [["Notify Sales Rep"]] }
  }
}`}
          </pre>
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
          n8n is deployed as a Docker container with the following configuration:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`# docker-compose.yml
version: '3.8'
services:
  n8n:
    image: n8nio/n8n:latest
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=\${N8N_PASSWORD}
      - N8N_HOST=n8n.bookingzone.com
      - N8N_PORT=5678
      - N8N_PROTOCOL=https
      - WEBHOOK_URL=https://n8n.bookingzone.com/
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=postgres
      - DB_POSTGRESDB_DATABASE=n8n
      - DB_POSTGRESDB_USER=n8n
      - DB_POSTGRESDB_PASSWORD=\${DB_PASSWORD}
    volumes:
      - n8n_data:/home/node/.n8n
      - ./custom-nodes:/home/node/.n8n/custom
    ports:
      - "5678:5678"
    restart: unless-stopped`}
          </pre>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Overview" },
  { id: "role", title: "Role in SuperERP" },
  { id: "workflows", title: "Key Workflows" },
  { id: "nodes", title: "Custom Nodes" },
  { id: "example", title: "Example Workflow" },
  { id: "deployment", title: "Deployment" },
];

const relatedDocs = [
  { title: "CrewAI", href: "/docs/integrations/crewai", description: "Multi-agent orchestration" },
  { title: "Data Flow", href: "/docs/blueprint/data-flow", description: "Data synchronization patterns" },
  { title: "ERPNext", href: "/docs/integrations/erpnext", description: "Core ERP integration" },
];

export default function N8n() {
  return (
    <DocPage
      category="AI Integrations"
      categoryColor="#8B5CF6"
      title="n8n Automation"
      description="Visual workflow automation hub that orchestrates data flows between all SuperERP systems."
      icon={Workflow}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "AutoGPT", href: "/docs/integrations/autogpt" }}
      nextDoc={{ name: "ERPNext", href: "/docs/integrations/erpnext" }}
      githubUrl="https://github.com/n8n-io/n8n"
      apiDocsUrl="https://docs.n8n.io"
    />
  );
}
