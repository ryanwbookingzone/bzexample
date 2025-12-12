"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { BarChart3, TrendingUp, DollarSign, Users } from "lucide-react";

export default function PowerBIReportsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Power BI Reports"
        description="View embedded Power BI analytics and reports"
        breadcrumbs={[{ label: "Reports" }, { label: "Power BI" }]}
      />

      <div className="p-6 space-y-6">
        {/* Report Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Revenue Reports</h3>
            <p className="text-sm text-gray-500">Daily, weekly, and monthly revenue analytics</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Customer Analytics</h3>
            <p className="text-sm text-gray-500">Customer behavior and trends</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Booking Trends</h3>
            <p className="text-sm text-gray-500">Booking patterns and forecasting</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Performance Metrics</h3>
            <p className="text-sm text-gray-500">KPIs and performance indicators</p>
          </div>
        </div>

        {/* Embedded Report Placeholder */}
        <SectionCard title="Revenue Dashboard">
          <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Power BI Report Embed Area</p>
              <p className="text-sm text-gray-500 mt-2">
                Configure your Power BI workspace and dataset ID to display reports here
              </p>
            </div>
          </div>
        </SectionCard>

        {/* Instructions */}
        <SectionCard title="Setup Instructions">
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">1. Configure Power BI</h4>
              <p className="text-gray-600">
                Set up your Power BI workspace and obtain the workspace ID and report IDs
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">2. Add Credentials</h4>
              <p className="text-gray-600">
                Add your Power BI service principal credentials to environment variables
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">3. Embed Reports</h4>
              <p className="text-gray-600">
                Use the Power BI Embedded SDK to display reports in this interface
              </p>
            </div>
          </div>
        </SectionCard>
      </div>
    </PageContainer>
  );
}


