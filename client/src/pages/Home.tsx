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
    href: "/modules/finance",
  },
  {
    icon: Users,
    title: "HR",
    description: "People operations, payroll, and attendance",
    iconColor: "text-blue-600",
    href: "/modules/hr",
  },
  {
    icon: Package,
    title: "Inventory",
    description: "Stock management and warehouse operations",
    iconColor: "text-amber-600",
    href: "/modules/inventory",
  },
  {
    icon: CheckCircle,
    title: "Projects",
    description: "Task management and time tracking",
    iconColor: "text-violet-600",
    href: "/modules/projects",
  },
  {
    icon: Building2,
    title: "Assets",
    description: "Fixed asset tracking and depreciation",
    iconColor: "text-slate-600",
    href: "/modules/assets",
  },
  {
    icon: CreditCard,
    title: "Commerce",
    description: "E-commerce engine powered by Saleor",
    iconColor: "text-pink-600",
    href: "/modules/commerce",
  },
];

// Industry Modules
const industryModules = [
  {
    icon: Clapperboard,
    title: "Cinema",
    description: "Movie theater operations and ticketing",
    iconColor: "text-red-600",
    href: "/industry/cinema",
  },
  {
    icon: Gamepad2,
    title: "Entertainment",
    description: "Arcade, bowling, laser tag, VR",
    iconColor: "text-cyan-600",
    href: "/industry/entertainment",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    description: "Hotel reservations and guest management",
    iconColor: "text-indigo-600",
    href: "/industry/hospitality",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Beverage",
    description: "Restaurant POS and kitchen display",
    iconColor: "text-orange-600",
    href: "/industry/fnb",
  },
  {
    icon: Ticket,
    title: "ScooterBug",
    description: "Equipment rental operations",
    iconColor: "text-green-600",
    href: "/industry/scooterbug",
  },
  {
    icon: Target,
    title: "Membership",
    description: "Loyalty programs and rewards",
    iconColor: "text-yellow-600",
    href: "/industry/membership",
  },
];

// Integrated Tools
const integratedTools = [
  {
    icon: TrendingUp,
    title: "CRM",
    description: "Sales pipeline and customer management",
    iconColor: "text-primary",
    href: "/tools/crm",
  },
  {
    icon: Calendar,
    title: "Schedule",
    description: "Booking calendar powered by Cal.com",
    iconColor: "text-primary",
    href: "/tools/schedule",
  },
  {
    icon: Brain,
    title: "AI Engine",
    description: "CrewAI, LangGraph, AutoGPT",
    iconColor: "text-primary",
    href: "/tools/ai",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Business intelligence with PostHog",
    iconColor: "text-primary",
    href: "/tools/analytics",
  },
  {
    icon: FileText,
    title: "Docs",
    description: "Collaborative document editing",
    iconColor: "text-primary",
    href: "/tools/docs",
  },
  {
    icon: FileSpreadsheet,
    title: "Sheets",
    description: "Spreadsheets and data tables",
    iconColor: "text-primary",
    href: "/tools/sheets",
  },
  {
    icon: BookOpen,
    title: "Wiki",
    description: "Knowledge base with Outline",
    iconColor: "text-primary",
    href: "/tools/wiki",
  },
  {
    icon: Headphones,
    title: "Support",
    description: "Helpdesk ticketing system",
    iconColor: "text-primary",
    href: "/tools/support",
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

            {/* Hero Video */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-16 max-w-5xl mx-auto"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/5 to-primary/10 p-1">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto rounded-xl"
                  poster="/images/hero-network.png"
                >
                  <source src="/videos/hero-demo.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                {/* Decorative overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent pointer-events-none rounded-xl" />
              </div>
              {/* Video caption */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center text-sm text-muted-foreground mt-4 flex items-center justify-center gap-2"
              >
                <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Live demo of the SuperERP dashboard
              </motion.p>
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
              description="Frequently used tools at your fingertips."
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
                  className={`${item.color} p-6 rounded-xl text-white text-left hover:scale-105 transition-transform duration-200 shadow-lg`}
                >
                  <item.icon className="h-8 w-8 mb-4" />
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-white/80 mt-1">{item.description}</p>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* AI Assistant Section */}
        <section id="ai" className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-violet-500/5 to-indigo-500/5">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="section-label">AI-Powered</span>
                <h2 className="text-foreground mb-4">
                  Your Intelligent Assistant
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Ask questions, generate reports, and automate workflows with
                  natural language. Powered by CrewAI, LangGraph, and AutoGPT.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Natural language queries across all modules",
                    "Automated report generation and analysis",
                    "Intelligent workflow suggestions",
                    "24/7 AI-powered support assistant",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button size="lg">
                  Try AI Assistant
                  <Zap className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <img
                  src="/images/ai-assistant.png"
                  alt="AI Assistant Interface"
                  className="w-full h-auto rounded-xl shadow-lg"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Dashboard Preview Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <SectionHeader
              label="Dashboard"
              title="Everything at a Glance"
              description="Real-time metrics and insights from across your entire operation."
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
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
        <section id="support" className="py-16 md:py-24 bg-primary">
          <div className="container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-white mb-4">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-lg text-white/80 mb-8">
                Join BookingZone and experience the power of a unified platform
                that grows with your business.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" variant="secondary">
                  Get Started Free
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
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
