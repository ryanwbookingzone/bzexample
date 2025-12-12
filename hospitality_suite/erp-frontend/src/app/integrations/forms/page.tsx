"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";

export default function FormsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Forms Integration"
        description="Manage JotForm and other form integrations"
        breadcrumbs={[{ label: "Integrations" }, { label: "Forms" }]}
      />
      <div className="p-6">
        <SectionCard>
          <p className="text-gray-500">Forms integration coming soon...</p>
        </SectionCard>
      </div>
    </PageContainer>
  );
}

