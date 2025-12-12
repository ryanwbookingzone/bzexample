"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";

export default function TransactionsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Transactions"
        description="View transaction history"
        breadcrumbs={[{ label: "Finance" }, { label: "Transactions" }]}
      />
      <div className="p-6">
        <SectionCard>
          <p className="text-gray-500">Transaction history coming soon...</p>
        </SectionCard>
      </div>
    </PageContainer>
  );
}

