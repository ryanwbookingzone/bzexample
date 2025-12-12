"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertTriangle, Home, ArrowLeft, Wrench } from "lucide-react";

export default function NotFound() {
  const pathname = usePathname();
  const [autoFixAttempted, setAutoFixAttempted] = useState(false);
  const [fixStatus, setFixStatus] = useState<"idle" | "fixing" | "success" | "failed">("idle");

  useEffect(() => {
    // Log 404 error for monitoring
    console.error(`404 Error: Page not found at ${pathname}`);
    
    // Send telemetry (optional - only in production)
    if (process.env.NODE_ENV === "production") {
      fetch("/api/telemetry/404", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: pathname, timestamp: new Date().toISOString() }),
      }).catch(() => {
        // Silently fail if telemetry endpoint doesn't exist
      });
    }
  }, [pathname]);

  const attemptAutoFix = async () => {
    setAutoFixAttempted(true);
    setFixStatus("fixing");

    try {
      // Attempt to auto-generate the missing page
      const response = await fetch("/api/auto-generate-page", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: pathname }),
      });

      if (response.ok) {
        setFixStatus("success");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        setFixStatus("failed");
      }
    } catch (error) {
      console.error("Auto-fix failed:", error);
      setFixStatus("failed");
    }
  };

  const suggestedLinks = [
    { label: "Dashboard", href: "/" },
    { label: "Bookings", href: "/bookings" },
    { label: "Front Desk", href: "/frontdesk" },
    { label: "Settings", href: "/settings" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-12 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-red-500 to-orange-600 rounded-full mb-6">
          <AlertTriangle className="w-12 h-12 text-white" />
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>

        {/* Path Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-500 mb-1">Requested Path:</p>
          <code className="text-sm font-mono text-red-600 break-all">{pathname}</code>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved. This could be because the feature is still under development.
        </p>

        {/* Auto-Fix Section */}
        {!autoFixAttempted && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <div className="flex items-start gap-3 mb-3">
              <Wrench className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <h3 className="font-semibold text-blue-900 mb-1">Autonomous Self-Improving System</h3>
                <p className="text-sm text-blue-700">
                  This system can automatically generate a placeholder page for this route. Click below to attempt auto-fix.
                </p>
              </div>
            </div>
            <button
              onClick={attemptAutoFix}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Auto-Generate Missing Page
            </button>
          </div>
        )}

        {/* Auto-Fix Status */}
        {autoFixAttempted && (
          <div className={`rounded-lg p-4 mb-8 ${
            fixStatus === "fixing" ? "bg-yellow-50 border border-yellow-200" :
            fixStatus === "success" ? "bg-green-50 border border-green-200" :
            "bg-red-50 border border-red-200"
          }`}>
            {fixStatus === "fixing" && (
              <p className="text-yellow-800">
                <span className="inline-block animate-spin mr-2">⚙️</span>
                Generating page... Please wait.
              </p>
            )}
            {fixStatus === "success" && (
              <p className="text-green-800">
                ✅ Page generated successfully! Reloading...
              </p>
            )}
            {fixStatus === "failed" && (
              <p className="text-red-800">
                ❌ Auto-generation failed. Please contact an administrator or use the links below.
              </p>
            )}
          </div>
        )}

        {/* Suggested Links */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Try these pages instead:</h3>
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

        {/* Back Button */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            <Home className="w-5 h-5" />
            Home
          </Link>
        </div>

        {/* Additional Info */}
        <p className="text-sm text-gray-500 mt-8">
          Error logged for monitoring. If this persists, please contact support.
        </p>
      </div>
    </div>
  );
}

