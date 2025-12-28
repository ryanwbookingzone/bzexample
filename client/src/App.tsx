import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

// Core Modules
import Finance from "./pages/modules/Finance";
import HR from "./pages/modules/HR";
import Inventory from "./pages/modules/Inventory";
import Projects from "./pages/modules/Projects";
import Assets from "./pages/modules/Assets";
import Commerce from "./pages/modules/Commerce";

// Industry Modules
import Cinema from "./pages/industry/Cinema";
import Entertainment from "./pages/industry/Entertainment";
import Hospitality from "./pages/industry/Hospitality";
import FnB from "./pages/industry/FnB";
import ScooterBug from "./pages/industry/ScooterBug";
import Membership from "./pages/industry/Membership";

// Integrated Tools
import CRM from "./pages/tools/CRM";
import Schedule from "./pages/tools/Schedule";
import AI from "./pages/tools/AI";
import Analytics from "./pages/tools/Analytics";
import Docs from "./pages/tools/Docs";
import Sheets from "./pages/tools/Sheets";
import Wiki from "./pages/tools/Wiki";
import Support from "./pages/tools/Support";

// Documentation - Index
import DocsIndex from "./pages/docs/DocsIndex";
import ToolsIndex from "./pages/docs/integrations/ToolsIndex";

// Documentation - Blueprint
import Architecture from "./pages/docs/blueprint/Architecture";
import UX from "./pages/docs/blueprint/UX";
import DataFlow from "./pages/docs/blueprint/DataFlow";
import Roadmap from "./pages/docs/blueprint/Roadmap";

// Documentation - AI Integrations
import CrewAI from "./pages/docs/integrations/CrewAI";
import LangGraph from "./pages/docs/integrations/LangGraph";
import AutoGPT from "./pages/docs/integrations/AutoGPT";
import N8n from "./pages/docs/integrations/N8n";

// Documentation - Core Infrastructure
import ERPNext from "./pages/docs/integrations/ERPNext";
import Supabase from "./pages/docs/integrations/Supabase";
import Keycloak from "./pages/docs/integrations/Keycloak";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      
      {/* Core Modules */}
      <Route path={"/modules/finance"} component={Finance} />
      <Route path={"/modules/hr"} component={HR} />
      <Route path={"/modules/inventory"} component={Inventory} />
      <Route path={"/modules/projects"} component={Projects} />
      <Route path={"/modules/assets"} component={Assets} />
      <Route path={"/modules/commerce"} component={Commerce} />
      
      {/* Industry Modules */}
      <Route path={"/industry/cinema"} component={Cinema} />
      <Route path={"/industry/entertainment"} component={Entertainment} />
      <Route path={"/industry/hospitality"} component={Hospitality} />
      <Route path={"/industry/fnb"} component={FnB} />
      <Route path={"/industry/scooterbug"} component={ScooterBug} />
      <Route path={"/industry/membership"} component={Membership} />
      
      {/* Integrated Tools */}
      <Route path={"/tools/crm"} component={CRM} />
      <Route path={"/tools/schedule"} component={Schedule} />
      <Route path={"/tools/ai"} component={AI} />
      <Route path={"/tools/analytics"} component={Analytics} />
      <Route path={"/tools/docs"} component={Docs} />
      <Route path={"/tools/sheets"} component={Sheets} />
      <Route path={"/tools/wiki"} component={Wiki} />
      <Route path={"/tools/support"} component={Support} />
      
      {/* Documentation */}
      <Route path={"/docs"} component={DocsIndex} />
      <Route path={"/docs/integrations"} component={ToolsIndex} />
      
      {/* Blueprint Documentation */}
      <Route path={"/docs/blueprint/architecture"} component={Architecture} />
      <Route path={"/docs/blueprint/ux"} component={UX} />
      <Route path={"/docs/blueprint/data-flow"} component={DataFlow} />
      <Route path={"/docs/blueprint/roadmap"} component={Roadmap} />
      
      {/* AI Integration Documentation */}
      <Route path={"/docs/integrations/crewai"} component={CrewAI} />
      <Route path={"/docs/integrations/langgraph"} component={LangGraph} />
      <Route path={"/docs/integrations/autogpt"} component={AutoGPT} />
      <Route path={"/docs/integrations/n8n"} component={N8n} />
      
      {/* Core Infrastructure Documentation */}
      <Route path={"/docs/integrations/erpnext"} component={ERPNext} />
      <Route path={"/docs/integrations/supabase"} component={Supabase} />
      <Route path={"/docs/integrations/keycloak"} component={Keycloak} />
      
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
