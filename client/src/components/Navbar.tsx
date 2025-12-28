import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BarChart3,
  BedDouble,
  Bot,
  Building2,
  Calculator,
  Calendar,
  ChefHat,
  Clapperboard,
  CreditCard,
  FileText,
  Gamepad2,
  Headphones,
  Menu,
  Package,
  Star,
  Table,
  Target,
  Users,
  BookOpen,
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const coreModules = [
  { label: "Finance", href: "/modules/finance", icon: Calculator, description: "Complete financial control" },
  { label: "HR", href: "/modules/hr", icon: Users, description: "People operations" },
  { label: "Inventory", href: "/modules/inventory", icon: Package, description: "Real-time stock visibility" },
  { label: "Projects", href: "/modules/projects", icon: Target, description: "Ship projects on time" },
  { label: "Assets", href: "/modules/assets", icon: Building2, description: "Track every asset" },
  { label: "Commerce", href: "/modules/commerce", icon: CreditCard, description: "Sell anywhere" },
];

const industryModules = [
  { label: "Cinema", href: "/industry/cinema", icon: Clapperboard, description: "Movie theater operations" },
  { label: "Entertainment", href: "/industry/entertainment", icon: Gamepad2, description: "Arcade & attractions" },
  { label: "Hospitality", href: "/industry/hospitality", icon: BedDouble, description: "Hotel management" },
  { label: "Food & Beverage", href: "/industry/fnb", icon: ChefHat, description: "Restaurant operations" },
  { label: "ScooterBug", href: "/industry/scooterbug", icon: Calendar, description: "Equipment rentals" },
  { label: "Membership", href: "/industry/membership", icon: Star, description: "Loyalty programs" },
];

const integratedTools = [
  { label: "CRM", href: "/tools/crm", icon: Users, description: "Close more deals" },
  { label: "Schedule", href: "/tools/schedule", icon: Calendar, description: "Booking made beautiful" },
  { label: "AI Engine", href: "/tools/ai", icon: Bot, description: "Intelligence that works" },
  { label: "Analytics", href: "/tools/analytics", icon: BarChart3, description: "Data-driven decisions" },
  { label: "Docs", href: "/tools/docs", icon: FileText, description: "Write together" },
  { label: "Sheets", href: "/tools/sheets", icon: Table, description: "Spreadsheets supercharged" },
  { label: "Wiki", href: "/tools/wiki", icon: BookOpen, description: "Knowledge base" },
  { label: "Support", href: "/tools/support", icon: Headphones, description: "Delight customers" },
];

interface NavLinkProps {
  href: string;
  icon: React.ElementType;
  label: string;
  description: string;
}

function NavLink({ href, icon: Icon, label, description }: NavLinkProps) {
  return (
    <NavigationMenuLink asChild>
      <Link
        href={href}
        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
      >
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium leading-none">{label}</span>
        </div>
        <p className="line-clamp-1 text-xs leading-snug text-muted-foreground">
          {description}
        </p>
      </Link>
    </NavigationMenuLink>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">BZ</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">BookingZone</span>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {/* Core Modules */}
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  location.startsWith("/modules") && "text-primary"
                )}
              >
                Modules
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-1 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {coreModules.map((item) => (
                    <li key={item.href}>
                      <NavLink {...item} />
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Industry Modules */}
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  location.startsWith("/industry") && "text-primary"
                )}
              >
                Industry
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-1 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {industryModules.map((item) => (
                    <li key={item.href}>
                      <NavLink {...item} />
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Integrated Tools */}
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  location.startsWith("/tools") && "text-primary"
                )}
              >
                Tools
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-1 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {integratedTools.map((item) => (
                    <li key={item.href}>
                      <NavLink {...item} />
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" size="sm">
            Log in
          </Button>
          <Button size="sm">Open Dashboard</Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px] overflow-y-auto">
            <div className="flex flex-col gap-4 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Menu</span>
              </div>
              
              <Accordion type="single" collapsible className="w-full">
                {/* Core Modules */}
                <AccordionItem value="modules">
                  <AccordionTrigger className="text-base font-medium">
                    Core Modules
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-2 pl-2">
                      {coreModules.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                        >
                          <item.icon className="h-4 w-4" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Industry Modules */}
                <AccordionItem value="industry">
                  <AccordionTrigger className="text-base font-medium">
                    Industry Modules
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-2 pl-2">
                      {industryModules.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                        >
                          <item.icon className="h-4 w-4" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Integrated Tools */}
                <AccordionItem value="tools">
                  <AccordionTrigger className="text-base font-medium">
                    Integrated Tools
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-2 pl-2">
                      {integratedTools.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                        >
                          <item.icon className="h-4 w-4" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div className="flex flex-col gap-3 pt-4 border-t">
                <Button variant="outline" className="w-full">
                  Log in
                </Button>
                <Button className="w-full">Open Dashboard</Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
