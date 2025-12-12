"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";

export default function HardwarePage() {
  return (
    <PageContainer>
      <PageHeader
        title="Hardware Integration"
        description="Manage hardware device integrations"
        breadcrumbs={[{ label: "Integrations" }, { label: "Hardware" }]}
      />
      <div className="p-6">
        <SectionCard>
          <p className="text-gray-500">Hardware integration coming soon...</p>
        </SectionCard>
      </div>
    </PageContainer>
  );
}

