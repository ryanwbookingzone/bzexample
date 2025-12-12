'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function DiagnosticPage() {
  const pathname = usePathname();
  const [info, setInfo] = useState<any>({});

  useEffect(() => {
    setInfo({
      currentPath: pathname,
      currentURL: window.location.href,
      origin: window.location.origin,
      hostname: window.location.hostname,
      port: window.location.port,
      protocol: window.location.protocol,
      hash: window.location.hash,
      search: window.location.search,
      userAgent: navigator.userAgent,
      cookies: document.cookie,
      localStorage: Object.keys(localStorage).length,
      sessionStorage: Object.keys(sessionStorage).length,
    });
  }, [pathname]);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🔍 Diagnostic Information</h1>
      
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Current Location</h2>
        <div className="space-y-2 font-mono text-sm">
          <div><strong>Path:</strong> {info.currentPath}</div>
          <div><strong>Full URL:</strong> {info.currentURL}</div>
          <div><strong>Origin:</strong> {info.origin}</div>
          <div><strong>Hostname:</strong> {info.hostname}</div>
          <div><strong>Port:</strong> {info.port}</div>
          <div><strong>Protocol:</strong> {info.protocol}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Storage Info</h2>
        <div className="space-y-2 font-mono text-sm">
          <div><strong>Cookies:</strong> {info.cookies || '(none)'}</div>
          <div><strong>LocalStorage items:</strong> {info.localStorage}</div>
          <div><strong>SessionStorage items:</strong> {info.sessionStorage}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Browser Info</h2>
        <div className="space-y-2 font-mono text-sm break-all">
          <div><strong>User Agent:</strong> {info.userAgent}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Navigation Test</h2>
        <div className="space-y-3">
          <a 
            href="/" 
            className="block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-center"
          >
            Test: Go to Root (/)
          </a>
          <a 
            href="/frontdesk" 
            className="block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-center"
          >
            Test: Go to /frontdesk
          </a>
          <a 
            href="/guest-experience" 
            className="block px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 text-center"
          >
            Test: Go to /guest-experience
          </a>
        </div>
      </div>

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
        <h3 className="font-bold text-yellow-800 mb-2">⚠️ If you see /frontdesk/chat-demo:</h3>
        <p className="text-sm text-yellow-700">
          That route does NOT exist in the codebase. Something external is redirecting you:
        </p>
        <ul className="text-sm text-yellow-700 mt-2 list-disc list-inside">
          <li>Browser extension (ad blocker, redirector, etc.)</li>
          <li>Network proxy or corporate firewall</li>
          <li>Hosts file redirect</li>
          <li>VPN or DNS configuration</li>
          <li>Another process on port 3000</li>
        </ul>
      </div>
    </div>
  );
}

