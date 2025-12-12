"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";

export default function PluginsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Plugins"
        description="Manage third-party plugins"
        breadcrumbs={[{ label: "Integrations" }, { label: "Plugins" }]}
      />
      <div className="p-6">
        <SectionCard>
          <p className="text-gray-500">Plugin management coming soon...</p>
        </SectionCard>
      </div>
    </PageContainer>
  );
}

