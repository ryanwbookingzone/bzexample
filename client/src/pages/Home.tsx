import Footer from "@/components/Footer";
import ModuleCard from "@/components/ModuleCard";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  Building2,
  Calendar,
  CheckCircle,
  Clapperboard,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Gamepad2,
  Headphones,
  Hotel,
  LayoutDashboard,
  LineChart,
  Package,
  Sparkles,
  Target,
  Ticket,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Wallet,
  Zap,
} from "lucide-react";

// Core ERP Modules
const coreModules = [
  {
    icon: Wallet,
    title: "Finance",
    description: "Accounting, GL, AP/AR, and financial reporting",
    iconColor: "text-emerald-600",
  },
  {
    icon: Users,
    title: "HR",
    description: "People operations, payroll, and attendance",
    iconColor: "text-blue-600",
  },
  {
    icon: Package,
    title: "Inventory",
    description: "Stock management and warehouse operations",
    iconColor: "text-amber-600",
  },
  {
    icon: CheckCircle,
    title: "Projects",
    description: "Task management and time tracking",
    iconColor: "text-violet-600",
  },
  {
    icon: Building2,
    title: "Assets",
    description: "Fixed asset tracking and depreciation",
    iconColor: "text-slate-600",
  },
  {
    icon: CreditCard,
    title: "Commerce",
    description: "E-commerce engine powered by Saleor",
    iconColor: "text-pink-600",
  },
];

// Industry Modules
const industryModules = [
  {
    icon: Clapperboard,
    title: "Cinema",
    description: "Movie theater operations and ticketing",
    iconColor: "text-red-600",
  },
  {
    icon: Gamepad2,
    title: "Entertainment",
    description: "Arcade, bowling, laser tag, VR",
    iconColor: "text-cyan-600",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    description: "Hotel reservations and guest management",
    iconColor: "text-indigo-600",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Beverage",
    description: "Restaurant POS and kitchen display",
    iconColor: "text-orange-600",
  },
  {
    icon: Ticket,
    title: "ScooterBug",
    description: "Equipment rental operations",
    iconColor: "text-green-600",
  },
  {
    icon: Target,
    title: "Membership",
    description: "Loyalty programs and rewards",
    iconColor: "text-yellow-600",
  },
];

// Integrated Tools
const integratedTools = [
  {
    icon: TrendingUp,
    title: "CRM",
    description: "Sales pipeline and customer management",
    iconColor: "text-primary",
  },
  {
    icon: Calendar,
    title: "Schedule",
    description: "Booking calendar powered by Cal.com",
    iconColor: "text-primary",
  },
  {
    icon: Brain,
    title: "AI Engine",
    description: "CrewAI, LangGraph, AutoGPT",
    iconColor: "text-primary",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Business intelligence with PostHog",
    iconColor: "text-primary",
  },
  {
    icon: FileText,
    title: "Docs",
    description: "Collaborative document editing",
    iconColor: "text-primary",
  },
  {
    icon: FileSpreadsheet,
    title: "Sheets",
    description: "Spreadsheets and data tables",
    iconColor: "text-primary",
  },
  {
    icon: BookOpen,
    title: "Wiki",
    description: "Knowledge base with Outline",
    iconColor: "text-primary",
  },
  {
    icon: Headphones,
    title: "Support",
    description: "Helpdesk ticketing system",
    iconColor: "text-primary",
  },
];

// Quick Access Items
const quickAccessItems = [
  {
    icon: CreditCard,
    title: "Point of Sale",
    description: "Process transactions",
    color: "bg-indigo-500",
  },
  {
    icon: LayoutDashboard,
    title: "Operator Dashboard",
    description: "Real-time operations",
    color: "bg-emerald-500",
  },
  {
    icon: LineChart,
    title: "Analytics",
    description: "Business intelligence",
    color: "bg-blue-500",
  },
  {
    icon: Calendar,
    title: "Booking Calendar",
    description: "Manage reservations",
    color: "bg-violet-500",
  },
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 lg:py-32">
          <div className="container">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.h1
                variants={fadeInUp}
                className="text-foreground mb-6"
              >
                One Platform.
                <br />
                <span className="text-primary">Every Operation.</span>
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
              >
                The unified SuperERP that seamlessly weaves 35+ tools into one
                powerful experience. Built on Frappe, designed for BookingZone.
              </motion.p>
              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Button size="lg" className="w-full sm:w-auto">
                  Open Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() =>
                    document
                      .querySelector("#modules")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explore Modules
                </Button>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-16 max-w-5xl mx-auto"
            >
              <img
                src="/images/hero-network.png"
                alt="SuperERP Network Visualization"
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </motion.div>
          </div>
        </section>

        {/* Core Modules Section */}
        <section id="modules" className="py-16 md:py-24 bg-secondary/50">
          <div className="container">
            <SectionHeader
              label="Core Modules"
              title="The Foundation of Your Business"
              description="Essential ERP modules that power every aspect of your operations, from finance to commerce."
            />
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {coreModules.map((module) => (
                <motion.div key={module.title} variants={fadeInUp}>
                  <ModuleCard {...module} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Industry Modules Section */}
        <section id="industry" className="py-16 md:py-24">
          <div className="container">
            <SectionHeader
              label="Industry Modules"
              title="Built for Your Business"
              description="Vertical-specific solutions designed for entertainment, hospitality, and service industries."
            />
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {industryModules.map((module) => (
                <motion.div key={module.title} variants={fadeInUp}>
                  <ModuleCard {...module} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Integrated Tools Section */}
        <section id="tools" className="py-16 md:py-24 bg-secondary/50">
          <div className="container">
            <SectionHeader
              label="Integrated Tools"
              title="Seamlessly Connected"
              description="Best-of-breed tools woven into a unified experience. No context switching, no data silos."
            />
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {integratedTools.map((tool) => (
                <motion.div key={tool.title} variants={fadeInUp}>
                  <ModuleCard {...tool} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <SectionHeader
              label="Quick Access"
              title="Jump Right In"
              description="Frequently used applications at your fingertips."
            />
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {quickAccessItems.map((item) => (
                <motion.button
                  key={item.title}
                  variants={fadeInUp}
                  className="group relative overflow-hidden rounded-xl bg-card border border-border p-6 text-left transition-all duration-300 hover:shadow-lg hover:border-primary/20"
                  onClick={() => {
                    import("sonner").then(({ toast }) => {
                      toast("Feature coming soon", {
                        description: `${item.title} will be available in the next release.`,
                      });
                    });
                  }}
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.color} text-white mb-4`}
                  >
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                  <ArrowRight className="absolute bottom-6 right-6 h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* AI Assistant Section */}
        <section
          id="ai"
          className="py-16 md:py-24 bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950/20 dark:to-background"
        >
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="section-label">AI-Powered Intelligence</span>
                <h2 className="text-foreground mb-6">
                  Your Business,
                  <br />
                  <span className="text-primary">Supercharged with AI</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  CrewAI, LangGraph, and AutoGPT working together to automate
                  your workflows, provide intelligent insights, and handle
                  complex tasks autonomously.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      icon: Zap,
                      title: "Smart Automation",
                      desc: "AI agents that complete complex tasks autonomously",
                    },
                    {
                      icon: Sparkles,
                      title: "Intelligent Chat",
                      desc: "Conversational AI that understands your business context",
                    },
                    {
                      icon: TrendingUp,
                      title: "Predictive Insights",
                      desc: "AI-powered forecasting and strategic recommendations",
                    },
                  ].map((feature) => (
                    <div key={feature.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <feature.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {feature.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {feature.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button size="lg" className="mt-8">
                  Try AI Assistant
                  <Sparkles className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative"
              >
                <img
                  src="/images/ai-assistant.png"
                  alt="AI Assistant Visualization"
                  className="w-full h-auto rounded-xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Activity Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <SectionHeader
              label="Live Dashboard"
              title="What's Happening"
              description="Real-time activity and key metrics from across your operations."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-5xl mx-auto"
            >
              <img
                src="/images/dashboard-preview.png"
                alt="Dashboard Preview"
                className="w-full h-auto rounded-xl shadow-lg border border-border"
              />
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="support" className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-primary-foreground mb-4">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-8">
                Join thousands of businesses using BookingZone SuperERP to
                streamline their operations and grow faster.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Get Started Free
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Contact Sales
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
