import DocPage from "@/components/DocPage";
import { Bot } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="space-y-4">
        <p>
          <strong>AutoGPT</strong> is an autonomous AI agent that can perform complex, multi-step tasks with minimal human intervention. In the SuperERP, AutoGPT handles background research, data enrichment, and automated report generation.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <h4 className="font-semibold text-foreground mb-1">Autonomous</h4>
            <p className="text-sm text-muted-foreground">Self-directed task completion without constant prompting</p>
          </div>
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <h4 className="font-semibold text-foreground mb-1">Web-Enabled</h4>
            <p className="text-sm text-muted-foreground">Can browse the web, read documents, and gather information</p>
          </div>
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <h4 className="font-semibold text-foreground mb-1">Long-Running</h4>
            <p className="text-sm text-muted-foreground">Handles tasks that take hours or days to complete</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "use-cases",
    title: "SuperERP Use Cases",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🔍 Lead Research & Enrichment</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Given a company name, AutoGPT researches the company's website, LinkedIn, news articles, and public filings to build a comprehensive profile.
            </p>
            <div className="text-xs bg-secondary/50 p-2 rounded">
              Output: Company size, industry, key contacts, recent news, tech stack, funding history
            </div>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">📊 Competitive Analysis</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Monitors competitor websites, pricing pages, and social media to track changes and generate weekly competitive intelligence reports.
            </p>
            <div className="text-xs bg-secondary/50 p-2 rounded">
              Output: Pricing changes, new features, marketing campaigns, customer reviews
            </div>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">📝 Content Generation</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Creates blog posts, product descriptions, and marketing copy based on product data and target audience specifications.
            </p>
            <div className="text-xs bg-secondary/50 p-2 rounded">
              Output: SEO-optimized content, social media posts, email templates
            </div>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🧹 Data Cleanup</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Identifies and corrects data quality issues: duplicate records, missing fields, outdated information.
            </p>
            <div className="text-xs bg-secondary/50 p-2 rounded">
              Output: Cleaned records, merge suggestions, validation reports
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "architecture",
    title: "Integration Architecture",
    content: (
      <div className="space-y-4">
        <p>
          AutoGPT runs as a background service, triggered by n8n workflows or scheduled tasks:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────┐
│                    Task Triggers                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │ n8n      │ │ Scheduled│ │ Manual   │ │ Webhook  │       │
│  │ Workflow │ │ Cron     │ │ Request  │ │ Event    │       │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘       │
│       └────────────┴────────────┴────────────┘              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    AutoGPT Agent                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    Task Queue                         │  │
│  └──────────────────────────────────────────────────────┘  │
│                              │                              │
│              ┌───────────────┼───────────────┐              │
│              ▼               ▼               ▼              │
│        ┌──────────┐   ┌──────────┐   ┌──────────┐          │
│        │ Web      │   │ File     │   │ Code     │          │
│        │ Browser  │   │ System   │   │ Executor │          │
│        └──────────┘   └──────────┘   └──────────┘          │
│                              │                              │
│                              ▼                              │
│                    ┌──────────────┐                         │
│                    │   Memory     │                         │
│                    │   (Redis)    │                         │
│                    └──────────────┘                         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Output Destinations                       │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │ ERPNext  │ │ Supabase │ │ Email    │ │ Slack    │       │
│  │ (CRM)    │ │ (Storage)│ │ (Report) │ │ (Notify) │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└─────────────────────────────────────────────────────────────┘`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "configuration",
    title: "Configuration",
    content: (
      <div className="space-y-4">
        <p>
          AutoGPT is configured via environment variables and task definitions:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`# .env configuration
OPENAI_API_KEY=sk-...
GOOGLE_API_KEY=...
MEMORY_BACKEND=redis
REDIS_URL=redis://localhost:6379

# Task definition (JSON)
{
  "task_id": "lead-research-001",
  "goal": "Research and enrich lead data for Acme Corp",
  "constraints": [
    "Only use publicly available information",
    "Complete within 30 minutes",
    "Store results in ERPNext Lead doctype"
  ],
  "tools_allowed": [
    "web_search",
    "web_browse",
    "file_write",
    "erpnext_api"
  ],
  "output_format": {
    "company_name": "string",
    "industry": "string",
    "employee_count": "number",
    "annual_revenue": "string",
    "key_contacts": [
      {
        "name": "string",
        "title": "string",
        "linkedin": "string"
      }
    ],
    "recent_news": ["string"],
    "tech_stack": ["string"]
  }
}`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "safety",
    title: "Safety & Guardrails",
    content: (
      <div className="space-y-4">
        <p>
          AutoGPT operates within strict safety boundaries:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Allowed Actions</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>✅ Read public web pages</li>
              <li>✅ Search Google/Bing</li>
              <li>✅ Read ERPNext data</li>
              <li>✅ Write to designated folders</li>
              <li>✅ Send notifications</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg border border-red-500/30 bg-red-500/5">
            <h4 className="font-semibold text-foreground mb-2">Blocked Actions</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>❌ Delete any data</li>
              <li>❌ Access financial systems</li>
              <li>❌ Send emails without approval</li>
              <li>❌ Execute arbitrary code</li>
              <li>❌ Access private networks</li>
            </ul>
          </div>
        </div>
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 mt-4">
          <p className="text-sm">
            <strong>Human Oversight:</strong> All AutoGPT outputs are flagged for human review before being committed to production systems. Critical actions require explicit approval.
          </p>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Overview" },
  { id: "use-cases", title: "SuperERP Use Cases" },
  { id: "architecture", title: "Integration Architecture" },
  { id: "configuration", title: "Configuration" },
  { id: "safety", title: "Safety & Guardrails" },
];

const relatedDocs = [
  { title: "CrewAI", href: "/docs/integrations/crewai", description: "Multi-agent orchestration" },
  { title: "LangGraph", href: "/docs/integrations/langgraph", description: "Stateful AI workflows" },
  { title: "n8n Automation", href: "/docs/integrations/n8n", description: "Workflow automation" },
];

export default function AutoGPT() {
  return (
    <DocPage
      category="AI Integrations"
      categoryColor="#8B5CF6"
      title="AutoGPT"
      description="Autonomous AI agents for background research, data enrichment, and automated report generation."
      icon={Bot}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "LangGraph", href: "/docs/integrations/langgraph" }}
      nextDoc={{ name: "n8n Automation", href: "/docs/integrations/n8n" }}
      githubUrl="https://github.com/Significant-Gravitas/AutoGPT"
      apiDocsUrl="https://docs.agpt.co"
    />
  );
}
