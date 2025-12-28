import ProductPage from "@/components/ProductPage";
import {
  Bot,
  Brain,
  MessageSquare,
  Sparkles,
  Workflow,
} from "lucide-react";

export default function AI() {
  return (
    <ProductPage
      category="AI Engine"
      categoryColor="#7C3AED"
      title="AI Engine"
      subtitle="Intelligence That Works For You"
      description="Harness the power of AI agents to automate complex workflows, answer questions, and make intelligent decisions. Built on cutting-edge AI frameworks for enterprise-grade automation."
      heroImage="/images/tools/ai_hero.png"
      heroImageAlt="AI Engine Dashboard"
      heroVideo="/videos/tools/ai_demo.mp4"
      features={[
        {
          icon: Bot,
          title: "AI Agents",
          description:
            "Deploy specialized agents for sales, support, analytics, and operations tasks.",
        },
        {
          icon: Workflow,
          title: "Workflow Automation",
          description:
            "Build complex multi-step automations with AI decision-making at each node.",
        },
        {
          icon: MessageSquare,
          title: "Intelligent Chat",
          description:
            "Natural language interface to query data, generate reports, and take actions.",
        },
        {
          icon: Brain,
          title: "Knowledge Base",
          description:
            "AI learns from your documents, SOPs, and data to provide contextual answers.",
        },
        {
          icon: Sparkles,
          title: "Predictive Insights",
          description:
            "AI-powered forecasting, anomaly detection, and recommendation engines.",
        },
      ]}
      benefits={[
        "Automate repetitive tasks",
        "24/7 intelligent assistance",
        "Natural language queries",
        "Custom AI agents",
        "Enterprise security",
        "Continuous learning",
      ]}
      poweredBy="CrewAI • LangGraph • AutoGPT"
      integrations={[
        "ERPNext Core",
        "OpenAI",
        "Anthropic",
        "All Modules",
        "External APIs",
        "Custom Models",
      ]}
      prevModule={{ name: "Schedule", href: "/tools/schedule" }}
      nextModule={{ name: "Analytics", href: "/tools/analytics" }}
      ctaTitle="Unlock AI Superpowers"
      ctaDescription="Give your team an AI co-pilot that works 24/7."
    />
  );
}
