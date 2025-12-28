import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  Users, GitBranch, Bot, Workflow, Database, Shield, ShoppingCart,
  Calendar, FileText, Table2, BookOpen, Headphones, BarChart3,
  Mail, MessageSquare, CreditCard, Globe, Server, Cloud,
  Clapperboard, Gamepad2, Hotel, UtensilsCrossed, Bike, Award,
  DollarSign, UserCheck, Package, FolderKanban, Building2, Store,
  Tractor, GraduationCap, Stethoscope, ChefHat, ArrowRight
} from "lucide-react";

const toolCategories = [
  {
    name: "AI & Automation",
    color: "#8B5CF6",
    tools: [
      { name: "CrewAI", icon: Users, href: "/docs/integrations/crewai", description: "Multi-agent AI orchestration" },
      { name: "LangGraph", icon: GitBranch, href: "/docs/integrations/langgraph", description: "Stateful AI workflows" },
      { name: "AutoGPT", icon: Bot, href: "/docs/integrations/autogpt", description: "Autonomous AI agents" },
      { name: "n8n", icon: Workflow, href: "/docs/integrations/n8n", description: "Workflow automation hub" },
    ]
  },
  {
    name: "Core Infrastructure",
    color: "#3B82F6",
    tools: [
      { name: "ERPNext", icon: Database, href: "/docs/integrations/erpnext", description: "Core ERP platform" },
      { name: "Supabase", icon: Cloud, href: "/docs/integrations/supabase", description: "Real-time database & auth" },
      { name: "Keycloak", icon: Shield, href: "/docs/integrations/keycloak", description: "Identity & SSO" },
      { name: "PostHog", icon: BarChart3, href: "/docs/integrations/posthog", description: "Product analytics" },
    ]
  },
  {
    name: "Commerce & CRM",
    color: "#10B981",
    tools: [
      { name: "Saleor", icon: ShoppingCart, href: "/docs/integrations/saleor", description: "Headless e-commerce" },
      { name: "SuiteCRM", icon: UserCheck, href: "/docs/integrations/suitecrm", description: "Enterprise CRM" },
      { name: "Stripe", icon: CreditCard, href: "/docs/integrations/stripe", description: "Payment processing" },
      { name: "Listmonk", icon: Mail, href: "/docs/integrations/listmonk", description: "Email marketing" },
    ]
  },
  {
    name: "Productivity Suite",
    color: "#F59E0B",
    tools: [
      { name: "Cal.com", icon: Calendar, href: "/docs/integrations/calcom", description: "Scheduling platform" },
      { name: "Docs", icon: FileText, href: "/docs/integrations/docs", description: "Collaborative documents" },
      { name: "Sheets", icon: Table2, href: "/docs/integrations/sheets", description: "Spreadsheet application" },
      { name: "Outline", icon: BookOpen, href: "/docs/integrations/outline", description: "Knowledge base wiki" },
      { name: "Plane", icon: FolderKanban, href: "/docs/integrations/plane", description: "Project management" },
      { name: "Chatwoot", icon: MessageSquare, href: "/docs/integrations/chatwoot", description: "Live chat support" },
      { name: "Helpdesk", icon: Headphones, href: "/docs/integrations/helpdesk", description: "Ticket management" },
      { name: "Forms", icon: Globe, href: "/docs/integrations/forms", description: "Form builder" },
    ]
  },
  {
    name: "Core Modules",
    color: "#EC4899",
    tools: [
      { name: "Finance", icon: DollarSign, href: "/docs/integrations/finance", description: "Accounting & GL" },
      { name: "HR", icon: UserCheck, href: "/docs/integrations/hr", description: "Human resources" },
      { name: "Inventory", icon: Package, href: "/docs/integrations/inventory", description: "Stock management" },
      { name: "Projects", icon: FolderKanban, href: "/docs/integrations/projects", description: "Project tracking" },
      { name: "Assets", icon: Building2, href: "/docs/integrations/assets", description: "Fixed asset management" },
      { name: "Commerce", icon: Store, href: "/docs/integrations/commerce", description: "E-commerce platform" },
    ]
  },
  {
    name: "Industry Verticals",
    color: "#EF4444",
    tools: [
      { name: "Cinema", icon: Clapperboard, href: "/docs/integrations/cinema", description: "Movie theater operations" },
      { name: "Entertainment", icon: Gamepad2, href: "/docs/integrations/entertainment", description: "Arcade & attractions" },
      { name: "Hospitality", icon: Hotel, href: "/docs/integrations/hospitality", description: "Hotel management" },
      { name: "Food & Beverage", icon: UtensilsCrossed, href: "/docs/integrations/fnb", description: "Restaurant operations" },
      { name: "ScooterBug", icon: Bike, href: "/docs/integrations/scooterbug", description: "Equipment rental" },
      { name: "Membership", icon: Award, href: "/docs/integrations/membership", description: "Loyalty programs" },
      { name: "Agriculture", icon: Tractor, href: "/docs/integrations/agriculture", description: "Farm management" },
      { name: "Education", icon: GraduationCap, href: "/docs/integrations/education", description: "School administration" },
      { name: "Healthcare", icon: Stethoscope, href: "/docs/integrations/healthcare", description: "Medical practice" },
    ]
  },
];

export default function ToolsIndex() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="container max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary mb-4">
              35+ Integrations
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Tool Integrations
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive documentation for every tool integrated into the BookingZone SuperERP platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tool Categories */}
      <section className="pb-24 px-4">
        <div className="container max-w-6xl">
          {toolCategories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <h2 className="text-2xl font-bold text-foreground">{category.name}</h2>
                <span className="text-sm text-muted-foreground">({category.tools.length} tools)</span>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.tools.map((tool) => (
                  <Link key={tool.name} href={tool.href}>
                    <div className="group p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div 
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: `${category.color}15` }}
                        >
                          <tool.icon 
                            className="w-5 h-5" 
                            style={{ color: category.color }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {tool.name}
                          </h3>
                          <p className="text-sm text-muted-foreground truncate">
                            {tool.description}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="pb-24 px-4">
        <div className="container max-w-6xl">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
            <h2 className="text-2xl font-bold text-foreground mb-4">Getting Started</h2>
            <p className="text-muted-foreground mb-6">
              New to the SuperERP? Start with the architecture blueprint to understand how all these tools work together.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/docs/blueprint/architecture">
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  Architecture Blueprint
                </button>
              </Link>
              <Link href="/docs/blueprint/data-flow">
                <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors">
                  Data Flow Patterns
                </button>
              </Link>
              <Link href="/docs/blueprint/roadmap">
                <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors">
                  Implementation Roadmap
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
