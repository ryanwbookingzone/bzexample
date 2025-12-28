import DocPage from "@/components/DocPage";
import { Users } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="space-y-4">
        <p>
          <strong>CrewAI</strong> is a multi-agent AI orchestration framework that enables teams of AI agents to work together on complex tasks. In the SuperERP, CrewAI powers intelligent automation across sales, support, operations, and analytics.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
            <h4 className="font-semibold text-foreground mb-1">Multi-Agent</h4>
            <p className="text-sm text-muted-foreground">Specialized agents collaborate on complex workflows</p>
          </div>
          <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
            <h4 className="font-semibold text-foreground mb-1">Role-Based</h4>
            <p className="text-sm text-muted-foreground">Each agent has defined expertise and responsibilities</p>
          </div>
          <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
            <h4 className="font-semibold text-foreground mb-1">Autonomous</h4>
            <p className="text-sm text-muted-foreground">Agents make decisions and take actions independently</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "agents",
    title: "SuperERP Agent Crew",
    content: (
      <div className="space-y-4">
        <p>
          The SuperERP deploys specialized AI agents for different business functions:
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🎯 Sales Agent</h4>
            <p className="text-sm text-muted-foreground mb-2">Handles lead qualification, follow-up scheduling, and proposal generation</p>
            <div className="text-xs bg-secondary/50 p-2 rounded font-mono">
              Role: "Senior Sales Representative" | Goal: "Qualify leads and maximize conversion"
            </div>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🎧 Support Agent</h4>
            <p className="text-sm text-muted-foreground mb-2">Triages tickets, suggests solutions, and escalates complex issues</p>
            <div className="text-xs bg-secondary/50 p-2 rounded font-mono">
              Role: "Customer Success Specialist" | Goal: "Resolve issues quickly and improve CSAT"
            </div>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">📊 Analytics Agent</h4>
            <p className="text-sm text-muted-foreground mb-2">Monitors KPIs, identifies trends, and generates insights</p>
            <div className="text-xs bg-secondary/50 p-2 rounded font-mono">
              Role: "Business Analyst" | Goal: "Surface actionable insights from data"
            </div>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">📦 Operations Agent</h4>
            <p className="text-sm text-muted-foreground mb-2">Manages inventory alerts, scheduling conflicts, and resource allocation</p>
            <div className="text-xs bg-secondary/50 p-2 rounded font-mono">
              Role: "Operations Manager" | Goal: "Optimize resource utilization and prevent stockouts"
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "integration",
    title: "Integration Architecture",
    content: (
      <div className="space-y-4">
        <p>
          CrewAI integrates with the SuperERP through n8n workflows and direct API calls:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────┐
│                      SuperERP Frontend                       │
│                    (AI Assistant Chat)                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     CrewAI Orchestrator                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │  Sales   │ │ Support  │ │Analytics │ │Operations│       │
│  │  Agent   │ │  Agent   │ │  Agent   │ │  Agent   │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
        ┌──────────┐   ┌──────────┐   ┌──────────┐
        │ ERPNext  │   │    n8n   │   │ Supabase │
        │   API    │   │ Webhooks │   │Real-time │
        └──────────┘   └──────────┘   └──────────┘`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "use-cases",
    title: "Use Cases",
    content: (
      <div className="space-y-6">
        <div className="p-4 rounded-lg border border-green-500/30 bg-green-500/5">
          <h4 className="font-semibold text-foreground mb-2">Lead Qualification Workflow</h4>
          <ol className="list-decimal pl-6 space-y-1 text-sm">
            <li>New lead arrives via web form → triggers n8n webhook</li>
            <li>Sales Agent analyzes lead data (company size, industry, intent signals)</li>
            <li>Agent scores lead (1-100) and assigns priority tier</li>
            <li>High-priority leads → immediate notification to sales rep</li>
            <li>Agent drafts personalized outreach email for approval</li>
          </ol>
        </div>
        
        <div className="p-4 rounded-lg border border-blue-500/30 bg-blue-500/5">
          <h4 className="font-semibold text-foreground mb-2">Support Ticket Resolution</h4>
          <ol className="list-decimal pl-6 space-y-1 text-sm">
            <li>Customer submits ticket → Support Agent receives context</li>
            <li>Agent searches knowledge base for similar issues</li>
            <li>Agent drafts response with solution steps</li>
            <li>If complex → escalates to human with full context summary</li>
            <li>Post-resolution → Agent updates knowledge base</li>
          </ol>
        </div>
        
        <div className="p-4 rounded-lg border border-orange-500/30 bg-orange-500/5">
          <h4 className="font-semibold text-foreground mb-2">Inventory Forecasting</h4>
          <ol className="list-decimal pl-6 space-y-1 text-sm">
            <li>Operations Agent monitors stock levels daily</li>
            <li>Analyzes historical sales data and seasonal patterns</li>
            <li>Predicts demand for next 30/60/90 days</li>
            <li>Generates purchase recommendations</li>
            <li>Creates Material Requests for approval</li>
          </ol>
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
          Example CrewAI configuration for the Sales Agent:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`from crewai import Agent, Task, Crew
from langchain_openai import ChatOpenAI

# Initialize LLM
llm = ChatOpenAI(model="gpt-4-turbo-preview", temperature=0.7)

# Define Sales Agent
sales_agent = Agent(
    role="Senior Sales Representative",
    goal="Qualify leads and maximize conversion rates",
    backstory="""You are an experienced sales professional 
    with deep knowledge of BookingZone's products and services. 
    You excel at identifying high-value prospects and crafting 
    personalized outreach strategies.""",
    llm=llm,
    tools=[
        ERPNextTool(),      # Access CRM data
        EmailTool(),        # Send emails
        CalendarTool(),     # Schedule meetings
        ResearchTool(),     # Company research
    ],
    verbose=True
)

# Define Task
qualify_lead_task = Task(
    description="""
    Analyze the new lead and provide:
    1. Lead score (1-100)
    2. Priority tier (Hot/Warm/Cold)
    3. Key insights about the company
    4. Recommended next action
    5. Draft outreach message
    """,
    agent=sales_agent,
    expected_output="Structured lead qualification report"
)

# Create Crew
sales_crew = Crew(
    agents=[sales_agent],
    tasks=[qualify_lead_task],
    verbose=True
)`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "api",
    title: "API Reference",
    content: (
      <div className="space-y-4">
        <p>
          CrewAI is exposed via a REST API for integration with n8n and the frontend:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Endpoint</th>
                <th className="text-left py-3 px-4 font-semibold">Method</th>
                <th className="text-left py-3 px-4 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">/api/crew/run</td>
                <td className="py-3 px-4">POST</td>
                <td className="py-3 px-4">Execute a crew with given inputs</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">/api/crew/status/{'{id}'}</td>
                <td className="py-3 px-4">GET</td>
                <td className="py-3 px-4">Check execution status</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">/api/crew/result/{'{id}'}</td>
                <td className="py-3 px-4">GET</td>
                <td className="py-3 px-4">Retrieve execution results</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">/api/agents</td>
                <td className="py-3 px-4">GET</td>
                <td className="py-3 px-4">List available agents</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Overview" },
  { id: "agents", title: "SuperERP Agent Crew" },
  { id: "integration", title: "Integration Architecture" },
  { id: "use-cases", title: "Use Cases" },
  { id: "configuration", title: "Configuration" },
  { id: "api", title: "API Reference" },
];

const relatedDocs = [
  { title: "LangGraph", href: "/docs/integrations/langgraph", description: "Stateful AI workflows" },
  { title: "AutoGPT", href: "/docs/integrations/autogpt", description: "Autonomous AI agents" },
  { title: "n8n Automation", href: "/docs/integrations/n8n", description: "Workflow automation" },
];

export default function CrewAI() {
  return (
    <DocPage
      category="AI Integrations"
      categoryColor="#8B5CF6"
      title="CrewAI"
      description="Multi-agent AI orchestration for intelligent automation across sales, support, and operations."
      icon={Users}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "Roadmap", href: "/docs/blueprint/roadmap" }}
      nextDoc={{ name: "LangGraph", href: "/docs/integrations/langgraph" }}
      githubUrl="https://github.com/joaomdmoura/crewAI"
      apiDocsUrl="https://docs.crewai.com"
    />
  );
}
