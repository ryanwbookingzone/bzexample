import DocPage from "@/components/DocPage";
import { Rocket } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Implementation Overview",
    content: (
      <div className="space-y-4">
        <p>
          The SuperERP implementation follows a <strong>phased rollout</strong> strategy, prioritizing foundational infrastructure before adding advanced features. Total estimated timeline: <strong>20-28 weeks</strong>.
        </p>
        <div className="grid md:grid-cols-4 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30 text-center">
            <div className="text-2xl font-bold text-blue-500">Phase 1</div>
            <div className="text-sm text-muted-foreground">Foundation</div>
            <div className="text-xs mt-1">4-6 weeks</div>
          </div>
          <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30 text-center">
            <div className="text-2xl font-bold text-purple-500">Phase 2</div>
            <div className="text-sm text-muted-foreground">AI Layer</div>
            <div className="text-xs mt-1">4-6 weeks</div>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-center">
            <div className="text-2xl font-bold text-green-500">Phase 3</div>
            <div className="text-sm text-muted-foreground">Productivity</div>
            <div className="text-xs mt-1">6-8 weeks</div>
          </div>
          <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30 text-center">
            <div className="text-2xl font-bold text-orange-500">Phase 4</div>
            <div className="text-sm text-muted-foreground">Engagement</div>
            <div className="text-xs mt-1">6-8 weeks</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "phase-1",
    title: "Phase 1: Foundation (Weeks 1-6)",
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          Establish core infrastructure, authentication, and data synchronization layer.
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h4 className="font-semibold text-foreground">ERPNext Core Setup</h4>
            </div>
            <p className="text-sm text-muted-foreground">Configure ERPNext on Frappe Cloud, set up custom DocTypes for BookingZone-specific modules (Cinema, Entertainment, Hospitality, etc.)</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h4 className="font-semibold text-foreground">Keycloak SSO</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy Keycloak, configure OIDC with ERPNext, set up user federation and role mapping</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h4 className="font-semibold text-foreground">n8n Automation Hub</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy n8n, create webhook receivers for ERPNext events, build initial sync workflows</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h4 className="font-semibold text-foreground">Supabase Real-time</h4>
            </div>
            <p className="text-sm text-muted-foreground">Set up Supabase project, configure real-time subscriptions, build sync bridge from ERPNext</p>
          </div>
        </div>
        <div className="p-4 bg-blue-500/5 rounded-lg border border-blue-500/20 mt-4">
          <strong>Milestone:</strong> Users can log in via SSO and access ERPNext with real-time data sync to Supabase.
        </div>
      </div>
    ),
  },
  {
    id: "phase-2",
    title: "Phase 2: AI Layer (Weeks 7-12)",
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          Integrate AI capabilities for intelligent automation and decision support.
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <h4 className="font-semibold text-foreground">CrewAI Multi-Agent System</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy CrewAI, create specialized agents (Sales, Support, Operations), integrate with n8n triggers</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <h4 className="font-semibold text-foreground">LangGraph Workflows</h4>
            </div>
            <p className="text-sm text-muted-foreground">Build stateful AI workflows for complex decision trees (pricing, inventory, scheduling)</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <h4 className="font-semibold text-foreground">AutoGPT Autonomous Tasks</h4>
            </div>
            <p className="text-sm text-muted-foreground">Configure AutoGPT for background research, report generation, and data enrichment</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <h4 className="font-semibold text-foreground">PostHog Analytics</h4>
            </div>
            <p className="text-sm text-muted-foreground">Integrate PostHog for product analytics, feature flags, and A/B testing infrastructure</p>
          </div>
        </div>
        <div className="p-4 bg-purple-500/5 rounded-lg border border-purple-500/20 mt-4">
          <strong>Milestone:</strong> AI assistant available throughout the platform, providing intelligent suggestions and automating routine tasks.
        </div>
      </div>
    ),
  },
  {
    id: "phase-3",
    title: "Phase 3: Productivity Suite (Weeks 13-20)",
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          Add collaborative tools and productivity applications.
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h4 className="font-semibold text-foreground">Cal.com Scheduling</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy Cal.com, integrate with CRM for meeting booking, sync with employee calendars</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h4 className="font-semibold text-foreground">Docs & Sheets</h4>
            </div>
            <p className="text-sm text-muted-foreground">Integrate collaborative document editing (OnlyOffice or similar), link to ERPNext records</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h4 className="font-semibold text-foreground">Outline Wiki</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy Outline for internal knowledge base, integrate SSO, set up team workspaces</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h4 className="font-semibold text-foreground">Plane Projects</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy Plane for project management, sync with ERPNext Projects, integrate time tracking</p>
          </div>
        </div>
        <div className="p-4 bg-green-500/5 rounded-lg border border-green-500/20 mt-4">
          <strong>Milestone:</strong> Full productivity suite available with scheduling, documents, wiki, and project management.
        </div>
      </div>
    ),
  },
  {
    id: "phase-4",
    title: "Phase 4: Customer Engagement (Weeks 21-28)",
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          Complete the platform with customer-facing tools and e-commerce capabilities.
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <h4 className="font-semibold text-foreground">CRM Enhancement</h4>
            </div>
            <p className="text-sm text-muted-foreground">Migrate GoHighLevel features to native CRM, add AI-powered lead scoring and automation</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <h4 className="font-semibold text-foreground">Saleor E-commerce</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy Saleor for headless e-commerce, sync products and orders with ERPNext</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <h4 className="font-semibold text-foreground">Listmonk Email Marketing</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy Listmonk, sync subscriber lists from CRM, create automated email campaigns</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <h4 className="font-semibold text-foreground">Helpdesk Support</h4>
            </div>
            <p className="text-sm text-muted-foreground">Deploy helpdesk system, integrate with CRM for customer context, add AI-powered responses</p>
          </div>
        </div>
        <div className="p-4 bg-orange-500/5 rounded-lg border border-orange-500/20 mt-4">
          <strong>Milestone:</strong> Complete SuperERP platform with all 35 tools integrated and operational.
        </div>
      </div>
    ),
  },
  {
    id: "success-metrics",
    title: "Success Metrics",
    content: (
      <div className="space-y-4">
        <p>
          Key performance indicators to track throughout implementation:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Technical Metrics</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• API response time &lt; 200ms (p95)</li>
              <li>• Real-time sync latency &lt; 500ms</li>
              <li>• System uptime &gt; 99.9%</li>
              <li>• Zero data loss during sync</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Business Metrics</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• User adoption rate &gt; 80%</li>
              <li>• Task completion time -30%</li>
              <li>• Support ticket volume -25%</li>
              <li>• Data entry errors -50%</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Implementation Overview" },
  { id: "phase-1", title: "Phase 1: Foundation" },
  { id: "phase-2", title: "Phase 2: AI Layer" },
  { id: "phase-3", title: "Phase 3: Productivity" },
  { id: "phase-4", title: "Phase 4: Engagement" },
  { id: "success-metrics", title: "Success Metrics" },
];

const relatedDocs = [
  { title: "Architecture", href: "/docs/blueprint/architecture", description: "System architecture overview" },
  { title: "Getting Started", href: "/docs/guides/getting-started", description: "Quick start guide" },
  { title: "Deployment", href: "/docs/guides/deployment", description: "Deployment guide" },
];

export default function Roadmap() {
  return (
    <DocPage
      category="Blueprint"
      categoryColor="#6366F1"
      title="Implementation Roadmap"
      description="Phased rollout plan, milestones, and success metrics for the SuperERP platform implementation."
      icon={Rocket}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "Data Flow", href: "/docs/blueprint/data-flow" }}
      nextDoc={{ name: "CrewAI Integration", href: "/docs/integrations/crewai" }}
    />
  );
}
