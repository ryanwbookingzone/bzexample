import DocPage from "@/components/DocPage";
import { Layers } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="space-y-4">
        <p>
          The BookingZone SuperERP is built on a <strong>unified architecture</strong> that seamlessly integrates 35+ open-source tools into a single, cohesive platform. The architecture follows four core principles:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Unified Frontend:</strong> A single React-based interface that presents all tools as native features</li>
          <li><strong>ERPNext as Single Source of Truth:</strong> All business data flows through ERPNext's robust data model</li>
          <li><strong>Event-Driven Integration:</strong> n8n orchestrates real-time data synchronization between systems</li>
          <li><strong>Centralized Identity:</strong> Keycloak provides SSO across all integrated tools</li>
        </ul>
      </div>
    ),
  },
  {
    id: "technology-stack",
    title: "Technology Stack",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Layer</th>
                <th className="text-left py-3 px-4 font-semibold">Technology</th>
                <th className="text-left py-3 px-4 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Frontend</td>
                <td className="py-3 px-4">React 19 + Tailwind CSS 4</td>
                <td className="py-3 px-4">Unified user interface</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Core ERP</td>
                <td className="py-3 px-4">Frappe/ERPNext v15</td>
                <td className="py-3 px-4">Business logic & data model</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Real-time DB</td>
                <td className="py-3 px-4">Supabase (PostgreSQL)</td>
                <td className="py-3 px-4">Real-time subscriptions & caching</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Automation</td>
                <td className="py-3 px-4">n8n</td>
                <td className="py-3 px-4">Workflow orchestration</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Identity</td>
                <td className="py-3 px-4">Keycloak</td>
                <td className="py-3 px-4">SSO & access management</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">AI Layer</td>
                <td className="py-3 px-4">CrewAI + LangGraph</td>
                <td className="py-3 px-4">Intelligent automation</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">Analytics</td>
                <td className="py-3 px-4">PostHog + Metabase</td>
                <td className="py-3 px-4">Product & business analytics</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "architecture-diagram",
    title: "Architecture Diagram",
    content: (
      <div className="space-y-4">
        <div className="p-6 bg-secondary/50 rounded-lg border border-border/50">
          <pre className="text-sm overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────────┐
│                    UNIFIED REACT FRONTEND                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │ Dashboard│ │  Modules │ │  Tools   │ │   Docs   │           │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      KEYCLOAK SSO GATEWAY                        │
│            (Authentication & Authorization Layer)                │
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│   ERPNext     │    │   Supabase    │    │   n8n         │
│   (Core ERP)  │◄──►│   (Real-time) │◄──►│   (Automation)│
│               │    │               │    │               │
│ • Finance     │    │ • WebSockets  │    │ • Workflows   │
│ • HR          │    │ • Edge Funcs  │    │ • Triggers    │
│ • Inventory   │    │ • Storage     │    │ • Webhooks    │
│ • Projects    │    │               │    │               │
└───────────────┘    └───────────────┘    └───────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        AI LAYER                                  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │ CrewAI   │ │LangGraph │ │ AutoGPT  │ │ Whisper  │           │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
└─────────────────────────────────────────────────────────────────┘`}
          </pre>
        </div>
        <p className="text-sm text-muted-foreground">
          The architecture ensures all components communicate through well-defined APIs and event streams, enabling loose coupling while maintaining data consistency.
        </p>
      </div>
    ),
  },
  {
    id: "integration-patterns",
    title: "Integration Patterns",
    content: (
      <div className="space-y-6">
        <p>
          Three primary integration patterns are used throughout the SuperERP:
        </p>
        
        <div className="space-y-4">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">1. API Integration (REST/GraphQL)</h4>
            <p className="text-muted-foreground text-sm mb-2">
              Used for: ERPNext, Supabase, Saleor, PostHog
            </p>
            <p className="text-sm">
              Direct API calls from the frontend or backend services. Best for request-response patterns where real-time updates aren't critical.
            </p>
          </div>
          
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">2. Embedded UI (iframe/Web Components)</h4>
            <p className="text-muted-foreground text-sm mb-2">
              Used for: Cal.com, Outline, Plane, Metabase
            </p>
            <p className="text-sm">
              Embedding existing UIs within the SuperERP shell. Provides full functionality with minimal development effort while maintaining SSO.
            </p>
          </div>
          
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">3. Native Frappe App</h4>
            <p className="text-muted-foreground text-sm mb-2">
              Used for: Finance, HR, Inventory, Industry Modules
            </p>
            <p className="text-sm">
              Custom Frappe applications that extend ERPNext's core functionality. Provides deepest integration with the data model.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "deployment",
    title: "Deployment Architecture",
    content: (
      <div className="space-y-4">
        <p>
          The SuperERP is deployed on <strong>Frappe Cloud</strong> with the following configuration:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Primary Instance:</strong> bzone.v.erpnext.com (Frappe Cloud managed)</li>
          <li><strong>Frontend:</strong> Static React app served via CDN</li>
          <li><strong>Supabase:</strong> Managed PostgreSQL with real-time subscriptions</li>
          <li><strong>n8n:</strong> Self-hosted on dedicated container</li>
          <li><strong>Keycloak:</strong> Self-hosted with PostgreSQL backend</li>
          <li><strong>AI Services:</strong> Containerized microservices (CrewAI, LangGraph)</li>
        </ul>
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 mt-4">
          <p className="text-sm">
            <strong>Note:</strong> All services communicate over HTTPS with mTLS for service-to-service authentication. Secrets are managed via environment variables injected at runtime.
          </p>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Overview" },
  { id: "technology-stack", title: "Technology Stack" },
  { id: "architecture-diagram", title: "Architecture Diagram" },
  { id: "integration-patterns", title: "Integration Patterns" },
  { id: "deployment", title: "Deployment Architecture" },
];

const relatedDocs = [
  { title: "User Experience", href: "/docs/blueprint/ux", description: "Unified UX design principles" },
  { title: "Data Flow", href: "/docs/blueprint/data-flow", description: "Data synchronization patterns" },
  { title: "ERPNext Integration", href: "/docs/integrations/erpnext", description: "Core ERP framework" },
  { title: "Keycloak SSO", href: "/docs/integrations/keycloak", description: "Identity management" },
];

export default function Architecture() {
  return (
    <DocPage
      category="Blueprint"
      categoryColor="#6366F1"
      title="Architecture Overview"
      description="System architecture, design principles, and technology stack for the BookingZone SuperERP platform."
      icon={Layers}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      nextDoc={{ name: "User Experience", href: "/docs/blueprint/ux" }}
      githubUrl="https://github.com/bookingzone/supererp"
    />
  );
}
