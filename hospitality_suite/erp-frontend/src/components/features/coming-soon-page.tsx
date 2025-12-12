"use client";

import Link from "next/link";
import { ArrowLeft, Construction, Lightbulb } from "lucide-react";
import { usePathname } from "next/navigation";

interface ComingSoonPageProps {
  moduleName: string;
  description?: string;
  suggestedLinks?: Array<{
    label: string;
    href: string;
  }>;
}

export function ComingSoonPage({ 
  moduleName, 
  description,
  suggestedLinks 
}: ComingSoonPageProps) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-12 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-6">
          <Construction className="w-10 h-10 text-white" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {moduleName}
        </h1>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold mb-6">
          <Lightbulb className="w-4 h-4" />
          <span>Coming Soon</span>
        </div>

        {/* Description */}
        <p className="text-lg text-gray-600 mb-8">
          {description || `The ${moduleName} module is currently under development. We're working hard to bring you this feature soon!`}
        </p>

        {/* Current Route Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-8">
          <p className="text-sm text-gray-500 mb-1">Current Path:</p>
          <code className="text-sm font-mono text-indigo-600">{pathname}</code>
        </div>

        {/* Suggested Links */}
        {suggestedLinks && suggestedLinks.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              You might be interested in:
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {suggestedLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        {/* Additional Info */}
        <p className="text-sm text-gray-500 mt-6">
          This page was auto-generated to prevent 404 errors. <br />
          If you need this feature urgently, please contact your administrator.
        </p>
      </div>
    </div>
  );
}

