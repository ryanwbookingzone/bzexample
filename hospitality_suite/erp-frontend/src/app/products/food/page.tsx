"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";

export default function FoodServicePage() {
  return (
    <PageContainer>
      <PageHeader
        title="Food Service"
        description="Manage food and beverage menu"
        breadcrumbs={[{ label: "Products" }, { label: "Food Service" }]}
      />
      <div className="p-6">
        <SectionCard>
          <p className="text-gray-500">Food service menu coming soon...</p>
        </SectionCard>
      </div>
    </PageContainer>
  );
}

