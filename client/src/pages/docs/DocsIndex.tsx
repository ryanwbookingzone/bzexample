import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  BookOpen,
  Brain,
  Code,
  Database,
  FileText,
  GitBranch,
  Layers,
  LayoutDashboard,
  Puzzle,
  Rocket,
  Server,
  Settings,
  Workflow,
  Zap,
} from "lucide-react";
import { Link } from "wouter";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const docCategories = [
  {
    title: "Blueprint",
    description: "Architecture, design principles, and implementation roadmap",
    icon: Layers,
    color: "#6366F1",
    docs: [
      { title: "Architecture Overview", href: "/docs/blueprint/architecture", description: "System architecture and design principles" },
      { title: "User Experience", href: "/docs/blueprint/ux", description: "Unified UX design and module structure" },
      { title: "Data Flow", href: "/docs/blueprint/data-flow", description: "Data synchronization and integration patterns" },
      { title: "Implementation Roadmap", href: "/docs/blueprint/roadmap", description: "Phased rollout plan and milestones" },
    ],
  },
  {
    title: "AI Integrations",
    description: "AI-powered automation and intelligent agents",
    icon: Brain,
    color: "#8B5CF6",
    docs: [
      { title: "CrewAI", href: "/docs/integrations/crewai", description: "Multi-agent AI orchestration" },
      { title: "LangGraph", href: "/docs/integrations/langgraph", description: "Stateful AI workflows" },
      { title: "AutoGPT", href: "/docs/integrations/autogpt", description: "Autonomous AI agents" },
      { title: "n8n Automation", href: "/docs/integrations/n8n", description: "Visual workflow automation" },
    ],
  },
  {
    title: "Core Integrations",
    description: "Essential platform integrations and services",
    icon: Puzzle,
    color: "#10B981",
    docs: [
      { title: "ERPNext", href: "/docs/integrations/erpnext", description: "Core ERP framework integration" },
      { title: "Keycloak SSO", href: "/docs/integrations/keycloak", description: "Identity and access management" },
      { title: "Supabase", href: "/docs/integrations/supabase", description: "Real-time database and auth" },
      { title: "PostHog", href: "/docs/integrations/posthog", description: "Product analytics platform" },
    ],
  },
  {
    title: "Productivity Tools",
    description: "Collaborative tools and productivity suite",
    icon: FileText,
    color: "#F59E0B",
    docs: [
      { title: "Cal.com", href: "/docs/integrations/calcom", description: "Scheduling infrastructure" },
      { title: "Outline Wiki", href: "/docs/integrations/outline", description: "Knowledge base platform" },
      { title: "Plane Projects", href: "/docs/integrations/plane", description: "Project management" },
      { title: "Listmonk", href: "/docs/integrations/listmonk", description: "Email marketing" },
    ],
  },
  {
    title: "Developer Guides",
    description: "Technical guides for developers",
    icon: Code,
    color: "#EC4899",
    docs: [
      { title: "Getting Started", href: "/docs/guides/getting-started", description: "Quick start guide" },
      { title: "API Reference", href: "/docs/guides/api", description: "REST API documentation" },
      { title: "Custom Modules", href: "/docs/guides/custom-modules", description: "Building custom modules" },
      { title: "Deployment", href: "/docs/guides/deployment", description: "Deployment to Frappe Cloud" },
    ],
  },
];

export default function DocsIndex() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-transparent">
          <div className="container">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <BookOpen className="w-4 h-4" />
                Documentation
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                SuperERP Documentation
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-muted-foreground mb-8">
                Comprehensive guides for architecture, integrations, and development. Everything you need to build and extend the unified BookingZone platform.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex justify-center gap-4">
                <Link href="/docs/blueprint/architecture">
                  <Button size="lg">
                    <Rocket className="w-4 h-4 mr-2" />
                    Get Started
                  </Button>
                </Link>
                <Link href="/docs/guides/api">
                  <Button variant="outline" size="lg">
                    <Code className="w-4 h-4 mr-2" />
                    API Reference
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-12 border-b border-border/50">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {[
                { icon: Layers, label: "Architecture", href: "/docs/blueprint/architecture" },
                { icon: Brain, label: "AI Integration", href: "/docs/integrations/crewai" },
                { icon: Database, label: "Data Flow", href: "/docs/blueprint/data-flow" },
                { icon: Workflow, label: "Automation", href: "/docs/integrations/n8n" },
              ].map((item) => (
                <motion.div key={item.label} variants={fadeInUp}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 p-4 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                  >
                    <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="font-medium text-foreground">{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-16"
            >
              {docCategories.map((category) => (
                <motion.div key={category.title} variants={fadeInUp}>
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="p-2 rounded-lg"
                      style={{ backgroundColor: `${category.color}15` }}
                    >
                      <category.icon className="w-6 h-6" style={{ color: category.color }} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
                      <p className="text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {category.docs.map((doc) => (
                      <Link
                        key={doc.href}
                        href={doc.href}
                        className="p-4 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                      >
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                          {doc.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {doc.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* All Tools Grid */}
        <section className="py-16 bg-secondary/30">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">All 35 Tool Integrations</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Complete documentation for every tool integrated into the SuperERP platform
                </p>
              </motion.div>
              <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {[
                  "ERPNext", "Keycloak", "n8n", "Supabase", "CrewAI", "LangGraph", "AutoGPT",
                  "Cal.com", "Saleor", "PostHog", "Outline", "Plane", "Listmonk", "Helpdesk",
                  "Docs", "Sheets", "Forms", "Penpot", "SuiteCRM", "Metabase", "Grafana",
                  "Finance", "HR", "Inventory", "Projects", "Assets", "Manufacturing",
                  "Cinema", "Entertainment", "Hospitality", "F&B", "ScooterBug", "Membership",
                  "Agriculture", "Education"
                ].map((tool) => (
                  <div
                    key={tool}
                    className="p-3 rounded-lg bg-background border border-border/50 text-center text-sm font-medium text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                  >
                    {tool}
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
