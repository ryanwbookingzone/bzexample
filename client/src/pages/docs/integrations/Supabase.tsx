import DocPage from "@/components/DocPage";
import { Cloud } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="space-y-4">
        <p>
          <strong>Supabase</strong> provides the real-time data layer for the SuperERP frontend. It caches frequently accessed data from ERPNext and enables instant updates across all connected clients.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <h4 className="font-semibold text-foreground mb-1">Real-time</h4>
            <p className="text-sm text-muted-foreground">WebSocket subscriptions for instant updates</p>
          </div>
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <h4 className="font-semibold text-foreground mb-1">PostgreSQL</h4>
            <p className="text-sm text-muted-foreground">Full SQL power with Row Level Security</p>
          </div>
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <h4 className="font-semibold text-foreground mb-1">Edge Functions</h4>
            <p className="text-sm text-muted-foreground">Serverless compute at the edge</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "role",
    title: "Role in SuperERP",
    content: (
      <div className="space-y-4">
        <p>
          Supabase acts as a <strong>read-optimized cache</strong> between the frontend and ERPNext:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────┐
│                    React Frontend                            │
│              (Real-time subscriptions)                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Supabase                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                PostgreSQL Cache                       │  │
│  │  customers, items, orders, leads, analytics          │  │
│  └──────────────────────────────────────────────────────┘  │
│                              │                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Real-time Subscriptions                  │  │
│  │  (WebSocket broadcast on INSERT/UPDATE/DELETE)       │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │ (n8n sync)
                              │
┌─────────────────────────────────────────────────────────────┐
│                    ERPNext (SSOT)                            │
│              (Source of truth)                               │
└─────────────────────────────────────────────────────────────┘`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "tables",
    title: "Database Schema",
    content: (
      <div className="space-y-4">
        <p>
          Key Supabase tables that mirror ERPNext DocTypes:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`-- Customers (synced from ERPNext Customer)
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  erpnext_name VARCHAR(255) UNIQUE NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  customer_group VARCHAR(100),
  territory VARCHAR(100),
  loyalty_points INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable real-time
ALTER PUBLICATION supabase_realtime ADD TABLE customers;

-- Row Level Security
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view customers in their territory"
  ON customers FOR SELECT
  USING (territory = auth.jwt() ->> 'territory');`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "realtime",
    title: "Real-time Subscriptions",
    content: (
      <div className="space-y-4">
        <p>
          The frontend subscribes to Supabase channels for instant updates:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`import { createClient } from '@supabase/supabase-js'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Subscribe to new orders
const ordersChannel = supabase
  .channel('orders')
  .on(
    'postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'orders' },
    (payload) => {
      console.log('New order:', payload.new)
      // Update UI immediately
      addOrderToList(payload.new)
    }
  )
  .subscribe()

// Subscribe to inventory changes
const inventoryChannel = supabase
  .channel('inventory')
  .on(
    'postgres_changes',
    { event: 'UPDATE', schema: 'public', table: 'items' },
    (payload) => {
      if (payload.new.stock_qty < payload.new.reorder_level) {
        showLowStockAlert(payload.new)
      }
    }
  )
  .subscribe()`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "edge-functions",
    title: "Edge Functions",
    content: (
      <div className="space-y-4">
        <p>
          Supabase Edge Functions handle lightweight compute tasks:
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">calculate-loyalty-points</h4>
            <p className="text-sm text-muted-foreground">
              Calculates and updates customer loyalty points after each transaction.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">generate-analytics-snapshot</h4>
            <p className="text-sm text-muted-foreground">
              Creates hourly snapshots of key metrics for the dashboard.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">validate-booking</h4>
            <p className="text-sm text-muted-foreground">
              Validates booking requests against availability before confirming.
            </p>
          </div>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Overview" },
  { id: "role", title: "Role in SuperERP" },
  { id: "tables", title: "Database Schema" },
  { id: "realtime", title: "Real-time Subscriptions" },
  { id: "edge-functions", title: "Edge Functions" },
];

const relatedDocs = [
  { title: "ERPNext", href: "/docs/integrations/erpnext", description: "Core ERP platform" },
  { title: "Data Flow", href: "/docs/blueprint/data-flow", description: "Data synchronization" },
  { title: "Keycloak", href: "/docs/integrations/keycloak", description: "Identity management" },
];

export default function Supabase() {
  return (
    <DocPage
      category="Core Infrastructure"
      categoryColor="#3B82F6"
      title="Supabase"
      description="Real-time database and authentication layer providing instant updates across all SuperERP clients."
      icon={Cloud}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "ERPNext", href: "/docs/integrations/erpnext" }}
      nextDoc={{ name: "Keycloak", href: "/docs/integrations/keycloak" }}
      githubUrl="https://github.com/supabase/supabase"
      apiDocsUrl="https://supabase.com/docs"
    />
  );
}
