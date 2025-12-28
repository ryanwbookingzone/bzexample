import DocPage from "@/components/DocPage";
import { Shield } from "lucide-react";

const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="space-y-4">
        <p>
          <strong>Keycloak</strong> provides centralized identity and access management for the SuperERP. It enables Single Sign-On (SSO) across all integrated systems with enterprise-grade security.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h4 className="font-semibold text-foreground mb-1">Single Sign-On</h4>
            <p className="text-sm text-muted-foreground">One login for all SuperERP systems</p>
          </div>
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h4 className="font-semibold text-foreground mb-1">Multi-Factor Auth</h4>
            <p className="text-sm text-muted-foreground">TOTP, SMS, and hardware keys</p>
          </div>
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h4 className="font-semibold text-foreground mb-1">RBAC</h4>
            <p className="text-sm text-muted-foreground">Role-based access control</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "sso",
    title: "SSO Integration",
    content: (
      <div className="space-y-4">
        <p>
          Keycloak provides SSO for all SuperERP components:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────┐
│                      User Login                              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Keycloak                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Authentication                           │  │
│  │  Username/Password, Social Login, MFA                │  │
│  └──────────────────────────────────────────────────────┘  │
│                              │                              │
│                              ▼                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              JWT Token Issued                         │  │
│  │  Contains: user_id, roles, permissions, territory    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
        ┌──────────┐   ┌──────────┐   ┌──────────┐
        │ SuperERP │   │ ERPNext  │   │ Supabase │
        │ Frontend │   │   API    │   │   API    │
        └──────────┘   └──────────┘   └──────────┘`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    id: "realms",
    title: "Realm Configuration",
    content: (
      <div className="space-y-4">
        <p>
          The BookingZone realm is configured with the following clients:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Client</th>
                <th className="text-left py-3 px-4 font-semibold">Type</th>
                <th className="text-left py-3 px-4 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">supererp-frontend</td>
                <td className="py-3 px-4">Public</td>
                <td className="py-3 px-4">React SPA authentication</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">erpnext-api</td>
                <td className="py-3 px-4">Confidential</td>
                <td className="py-3 px-4">ERPNext backend auth</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">supabase</td>
                <td className="py-3 px-4">Confidential</td>
                <td className="py-3 px-4">Supabase JWT validation</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4 font-mono text-primary">n8n</td>
                <td className="py-3 px-4">Confidential</td>
                <td className="py-3 px-4">Automation service auth</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "roles",
    title: "Roles & Permissions",
    content: (
      <div className="space-y-4">
        <p>
          Keycloak manages roles that map to ERPNext permissions:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">System Roles</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <code>admin</code> - Full system access</li>
              <li>• <code>manager</code> - Department management</li>
              <li>• <code>employee</code> - Standard user access</li>
              <li>• <code>guest</code> - Limited read access</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-foreground mb-2">Module Roles</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <code>sales_user</code> - CRM & Sales access</li>
              <li>• <code>inventory_user</code> - Stock management</li>
              <li>• <code>accounts_user</code> - Financial access</li>
              <li>• <code>hr_user</code> - HR module access</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "frontend",
    title: "Frontend Integration",
    content: (
      <div className="space-y-4">
        <p>
          The React frontend uses Keycloak JS adapter:
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <pre className="text-sm overflow-x-auto">
{`import Keycloak from 'keycloak-js'

const keycloak = new Keycloak({
  url: 'https://auth.bookingzone.com',
  realm: 'bookingzone',
  clientId: 'supererp-frontend'
})

// Initialize on app load
keycloak.init({ 
  onLoad: 'check-sso',
  silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html'
}).then((authenticated) => {
  if (authenticated) {
    // User is logged in
    console.log('User:', keycloak.tokenParsed?.preferred_username)
    console.log('Roles:', keycloak.tokenParsed?.realm_access?.roles)
    
    // Set token for API calls
    axios.defaults.headers.common['Authorization'] = \`Bearer \${keycloak.token}\`
  }
})

// Token refresh
keycloak.onTokenExpired = () => {
  keycloak.updateToken(30).catch(() => {
    keycloak.login()
  })
}`}
          </pre>
        </div>
      </div>
    ),
  },
];

const tableOfContents = [
  { id: "overview", title: "Overview" },
  { id: "sso", title: "SSO Integration" },
  { id: "realms", title: "Realm Configuration" },
  { id: "roles", title: "Roles & Permissions" },
  { id: "frontend", title: "Frontend Integration" },
];

const relatedDocs = [
  { title: "Architecture", href: "/docs/blueprint/architecture", description: "System architecture" },
  { title: "Supabase", href: "/docs/integrations/supabase", description: "Real-time database" },
  { title: "ERPNext", href: "/docs/integrations/erpnext", description: "Core ERP platform" },
];

export default function Keycloak() {
  return (
    <DocPage
      category="Core Infrastructure"
      categoryColor="#3B82F6"
      title="Keycloak"
      description="Centralized identity and access management providing SSO and RBAC across all SuperERP systems."
      icon={Shield}
      sections={sections}
      tableOfContents={tableOfContents}
      relatedDocs={relatedDocs}
      prevDoc={{ name: "Supabase", href: "/docs/integrations/supabase" }}
      nextDoc={{ name: "PostHog", href: "/docs/integrations/posthog" }}
      githubUrl="https://github.com/keycloak/keycloak"
      apiDocsUrl="https://www.keycloak.org/documentation"
    />
  );
}
