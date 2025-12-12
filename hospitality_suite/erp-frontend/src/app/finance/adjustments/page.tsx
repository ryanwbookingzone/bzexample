"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";

export default function AdjustmentsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Financial Adjustments"
        description="Manage manual financial adjustments"
        breadcrumbs={[{ label: "Finance" }, { label: "Adjustments" }]}
      />
      <div className="p-6">
        <SectionCard>
          <p className="text-gray-500">Financial adjustments coming soon...</p>
        </SectionCard>
      </div>
    </PageContainer>
  );
}

