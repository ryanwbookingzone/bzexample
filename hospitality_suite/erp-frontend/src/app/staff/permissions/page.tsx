"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";

export default function PermissionsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Permissions"
        description="Manage user roles and permissions"
        breadcrumbs={[{ label: "Staff" }, { label: "Permissions" }]}
      />
      <div className="p-6">
        <SectionCard>
          <p className="text-gray-500">Permissions management coming soon...</p>
        </SectionCard>
      </div>
    </PageContainer>
  );
}

