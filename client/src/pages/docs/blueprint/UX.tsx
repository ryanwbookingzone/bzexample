import DocPage from "@/components/DocPage";
import { LayoutDashboard } from "lucide-react";

const sections = [
  {
    id: "design-philosophy",
    title: "Design Philosophy",
    content: (
      <div className="space-y-4">
        <p>
          The SuperERP user experience is built on the principle of <strong>"invisible integration"</strong>—users should never feel like they're switching between different tools. Every feature feels native, consistent, and purposeful.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Consistency</h4>
            <p className="text-sm text-muted-foreground">
              Unified design language across all 35+ tools with consistent typography, spacing, colors, and interaction patterns.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Context Awareness</h4>
            <p className="text-sm text-muted-foreground">
              The interface adapts based on user role, current task, and business context to surface relevant information.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Progressive Disclosure</h4>
            <p className="text-sm text-muted-foreground">
              Complex features are revealed gradually, keeping the interface clean while power users can access advanced options.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">AI-First</h4>
            <p className="text-sm text-muted-foreground">
              AI assistance is woven throughout, from natural language search to predictive suggestions and automated workflows.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "module-structure",
    title: "Module Structure",
    content: (
      <div className="space-y-4">
        <p>
          The SuperERP is organized into logical module groups that reflect business operations:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Category</th>
                <th className="text-left py-3 px-4 font-semibold">Modules</th>
                <th className="text-left py-3 px-4 font-semibold">Primary Users</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-medium">Core</td>
                <td className="py-3 px-4">Finance, HR, Inventory, Projects, Assets, Commerce</td>
                <td className="py-3 px-4">All departments</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-medium">Industry</td>
                <td className="py-3 px-4">Cinema, Entertainment, Hospitality, F&B, ScooterBug, Membership</td>
                <td className="py-3 px-4">Operations teams</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-medium">Tools</td>
                <td className="py-3 px-4">CRM, Schedule, AI, Analytics, Docs, Sheets, Wiki, Support</td>
                <td className="py-3 px-4">Cross-functional</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-medium">Admin</td>
                <td className="py-3 px-4">Settings, Users, Roles, Integrations, Audit</td>
                <td className="py-3 px-4">Administrators</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "user-journey",
    title: "A Day in the Life",
    content: (
      <div className="space-y-4">
        <p>
          Here's how a typical user experiences the SuperERP throughout their workday:
        </p>
        <div className="space-y-4 mt-4">
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-primary font-bold">1</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">8:00 AM - Dashboard</h4>
              <p className="text-sm text-muted-foreground">
                Sarah logs in via Keycloak SSO and sees her personalized dashboard with today's tasks, KPIs, and AI-generated insights about yesterday's performance.
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-primary font-bold">2</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">9:00 AM - CRM</h4>
              <p className="text-sm text-muted-foreground">
                She reviews the sales pipeline, sees a lead that came in overnight, and uses the AI assistant to draft a personalized follow-up email.
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-primary font-bold">3</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">10:30 AM - Schedule</h4>
              <p className="text-sm text-muted-foreground">
                A client books a meeting through Cal.com. The event automatically syncs to her calendar and creates a CRM activity.
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-primary font-bold">4</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">2:00 PM - Projects</h4>
              <p className="text-sm text-muted-foreground">
                She updates project tasks in Plane, which automatically logs time and updates the project's financial forecast in the Finance module.
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-primary font-bold">5</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">4:00 PM - Analytics</h4>
              <p className="text-sm text-muted-foreground">
                She checks the analytics dashboard to see real-time revenue, customer satisfaction scores, and inventory levels—all in one view.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "navigation",
    title: "Navigation System",
    content: (
      <div className="space-y-4">
        <p>
          The navigation system is designed for speed and discoverability:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Global Search (⌘K):</strong> AI-powered search across all modules, documents, and records</li>
          <li><strong>Top Navigation:</strong> Module categories with dropdown menus for quick access</li>
          <li><strong>Sidebar:</strong> Context-sensitive navigation within each module</li>
          <li><strong>Breadcrumbs:</strong> Clear path indication with quick navigation to parent pages</li>
          <li><strong>Quick Actions:</strong> Floating action button for common tasks (new record, search, AI assistant)</li>
          <li><strong>Keyboard Shortcuts:</strong> Power users can navigate entirely via keyboard</li>
        </ul>
        <div className="p-4 bg-secondary/50 rounded-lg mt-4">
          <h4 className="font-semibold text-foreground mb-2">Keyboard Shortcuts</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div><code className="bg-background px-2 py-1 rounded">⌘K</code> Global search</div>
            <div><code className="bg-background px-2 py-1 rounded">⌘/</code> AI assistant</div>
            <div><code className="bg-background px-2 py-1 rounded">⌘N</code> New record</div>
            <div><code className="bg-background px-2 py-1 rounded">⌘S</code> Save</div>
            <div><code className="bg-background px-2 py-1 rounded">⌘⇧P</code> Command palette</div>
            <div><code className="bg-background px-2 py-1 rounded">Esc</code> Close modal</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "responsive-design",
    title: "Responsive Design",
    content: (
      <div className="space-y-4">
        <p>
          The SuperERP is fully responsive with optimized experiences for each device type:
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Desktop</h4>
            <p className="text-sm text-muted-foreground">
              Full-featured experience with multi-column layouts, keyboard shortcuts, and advanced data visualization.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Tablet</h4>
            <p className="text-sm text-muted-foreground">
              Touch-optimized with collapsible sidebar, larger tap targets, and gesture support for common actions.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Mobile</h4>
            <p className="text-sm text-muted-foreground">
              Focused task-based interface with bottom navigation, swipe actions, and offline-first capabilities.
            </p>
          </div>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "design-philosophy", title: "Design Philosophy" },
  { id: "module-structure", title: "Module Structure" },
  { id: "user-journey", title: "A Day in the Life" },
  { id: "navigation", title: "Navigation System" },
  { id: "responsive-design", title: "Responsive Design" },
];

const relatedDocs = [
  { title: "Architecture", href: "/docs/blueprint/architecture", description: "System architecture overview" },
  { title: "Data Flow", href: "/docs/blueprint/data-flow", description: "Data synchronization patterns" },
  { title: "Getting Started", href: "/docs/guides/getting-started", description: "Quick start guide" },
];

export default function UX() {
  return (
    <DocPage
      category="Blueprint"
      categoryColor="#6366F1"
      title="User Experience"
      description="Unified UX design principles, module structure, and navigation patterns for the SuperERP platform."
      icon={LayoutDashboard}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "Architecture", href: "/docs/blueprint/architecture" }}
      nextDoc={{ name: "Data Flow", href: "/docs/blueprint/data-flow" }}
    />
  );
}
