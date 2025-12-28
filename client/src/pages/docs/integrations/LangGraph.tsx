import DocPage from "@/components/DocPage";
import { GitBranch } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="space-y-4">
        <p>
          <strong>LangGraph</strong> is a library for building stateful, multi-actor AI applications. It enables complex decision trees, conditional branching, and persistent state management for AI workflows in the SuperERP.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-violet-500/10 border border-violet-500/30">
            <h4 className="font-semibold text-foreground mb-1">Stateful</h4>
            <p className="text-sm text-muted-foreground">Maintains context across multiple interactions</p>
          </div>
          <div className="p-4 rounded-lg bg-violet-500/10 border border-violet-500/30">
            <h4 className="font-semibold text-foreground mb-1">Cyclic Graphs</h4>
            <p className="text-sm text-muted-foreground">Supports loops and iterative refinement</p>
          </div>
          <div className="p-4 rounded-lg bg-violet-500/10 border border-violet-500/30">
            <h4 className="font-semibold text-foreground mb-1">Human-in-Loop</h4>
            <p className="text-sm text-muted-foreground">Pause for approval at critical decision points</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "workflows",
    title: "SuperERP Workflows",
    content: (
      <div className="space-y-4">
        <p>
          LangGraph powers complex decision workflows that require state persistence and conditional logic:
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🎫 Dynamic Pricing Engine</h4>
            <p className="text-sm text-muted-foreground">
              Analyzes demand, competitor pricing, inventory levels, and customer segments to recommend optimal pricing in real-time.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">📋 Approval Workflows</h4>
            <p className="text-sm text-muted-foreground">
              Multi-step approval processes with conditional routing based on amount, department, and risk level.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">🔄 Order Fulfillment</h4>
            <p className="text-sm text-muted-foreground">
              Orchestrates inventory allocation, shipping selection, and customer communication with rollback on failures.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">📊 Report Generation</h4>
            <p className="text-sm text-muted-foreground">
              Iteratively gathers data, generates visualizations, and refines reports based on feedback.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "graph-structure",
    title: "Graph Structure",
    content: (
      <div className="space-y-4">
        <p>
          Example LangGraph structure for the Dynamic Pricing workflow:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`                    ┌─────────────┐
                    │    START    │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │ Gather Data │
                    │ (Inventory, │
                    │  Demand,    │
                    │  Competitors)│
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  Analyze    │
                    │  Factors    │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
        ┌──────────┐ ┌──────────┐ ┌──────────┐
        │ Low      │ │ Normal   │ │ High     │
        │ Demand   │ │ Demand   │ │ Demand   │
        └────┬─────┘ └────┬─────┘ └────┬─────┘
             │            │            │
             ▼            ▼            ▼
        ┌──────────┐ ┌──────────┐ ┌──────────┐
        │ Discount │ │ Standard │ │ Premium  │
        │ Strategy │ │ Pricing  │ │ Pricing  │
        └────┬─────┘ └────┬─────┘ └────┬─────┘
             │            │            │
             └────────────┼────────────┘
                          │
                          ▼
                   ┌─────────────┐
                   │  Generate   │
                   │ Recommendation│
                   └──────┬──────┘
                          │
                          ▼
                   ┌─────────────┐
                   │  Human      │◄──── Approval Required?
                   │  Review     │
                   └──────┬──────┘
                          │
              ┌───────────┴───────────┐
              ▼                       ▼
        ┌──────────┐           ┌──────────┐
        │ Approved │           │ Rejected │
        │ → Apply  │           │ → Revise │──────┐
        └──────────┘           └──────────┘      │
                                                 │
                                    (Loop back to Analyze)
`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "implementation",
    title: "Implementation",
    content: (
      <div className="space-y-4">
        <p>
          Example LangGraph implementation for the pricing workflow:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`from langgraph.graph import StateGraph, END
from typing import TypedDict, Literal

class PricingState(TypedDict):
    product_id: str
    current_price: float
    inventory_level: int
    demand_score: float
    competitor_prices: list[float]
    recommended_price: float
    strategy: str
    approved: bool

def gather_data(state: PricingState) -> PricingState:
    """Fetch inventory, demand, and competitor data"""
    # Call ERPNext API for inventory
    # Call analytics for demand score
    # Call competitor monitoring service
    return {
        **state,
        "inventory_level": 150,
        "demand_score": 0.75,
        "competitor_prices": [99.99, 104.99, 89.99]
    }

def analyze_demand(state: PricingState) -> Literal["low", "normal", "high"]:
    """Route based on demand analysis"""
    if state["demand_score"] < 0.3:
        return "low"
    elif state["demand_score"] > 0.7:
        return "high"
    return "normal"

def apply_discount(state: PricingState) -> PricingState:
    return {**state, "strategy": "discount", "recommended_price": state["current_price"] * 0.85}

def apply_standard(state: PricingState) -> PricingState:
    return {**state, "strategy": "standard", "recommended_price": state["current_price"]}

def apply_premium(state: PricingState) -> PricingState:
    return {**state, "strategy": "premium", "recommended_price": state["current_price"] * 1.15}

# Build graph
workflow = StateGraph(PricingState)

workflow.add_node("gather_data", gather_data)
workflow.add_node("discount", apply_discount)
workflow.add_node("standard", apply_standard)
workflow.add_node("premium", apply_premium)

workflow.set_entry_point("gather_data")
workflow.add_conditional_edges("gather_data", analyze_demand, {
    "low": "discount",
    "normal": "standard",
    "high": "premium"
})

workflow.add_edge("discount", END)
workflow.add_edge("standard", END)
workflow.add_edge("premium", END)

app = workflow.compile()`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "state-persistence",
    title: "State Persistence",
    content: (
      <div className="space-y-4">
        <p>
          LangGraph workflows persist state to Supabase for durability and resumability:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Checkpoint Storage:</strong> Each node execution saves state to Supabase</li>
          <li><strong>Resume on Failure:</strong> Workflows can resume from last checkpoint after crashes</li>
          <li><strong>Human-in-Loop:</strong> Workflows pause at approval nodes and resume when approved</li>
          <li><strong>Audit Trail:</strong> Full execution history stored for compliance and debugging</li>
        </ul>
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 mt-4">
          <p className="text-sm">
            <strong>Tip:</strong> Use the <code>interrupt_before</code> parameter to pause workflows before critical nodes that require human approval.
          </p>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Overview" },
  { id: "workflows", title: "SuperERP Workflows" },
  { id: "graph-structure", title: "Graph Structure" },
  { id: "implementation", title: "Implementation" },
  { id: "state-persistence", title: "State Persistence" },
];

const relatedDocs = [
  { title: "CrewAI", href: "/docs/integrations/crewai", description: "Multi-agent orchestration" },
  { title: "AutoGPT", href: "/docs/integrations/autogpt", description: "Autonomous AI agents" },
  { title: "n8n Automation", href: "/docs/integrations/n8n", description: "Workflow automation" },
];

export default function LangGraph() {
  return (
    <DocPage
      category="AI Integrations"
      categoryColor="#8B5CF6"
      title="LangGraph"
      description="Stateful AI workflows with conditional branching, loops, and human-in-the-loop approval."
      icon={GitBranch}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "CrewAI", href: "/docs/integrations/crewai" }}
      nextDoc={{ name: "AutoGPT", href: "/docs/integrations/autogpt" }}
      githubUrl="https://github.com/langchain-ai/langgraph"
      apiDocsUrl="https://langchain-ai.github.io/langgraph/"
    />
  );
}
