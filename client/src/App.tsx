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
