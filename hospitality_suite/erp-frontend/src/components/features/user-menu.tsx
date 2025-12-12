"use client";

// ============================================================
// AUTHENTICATION DISABLED
// This component uses NextAuth session which is currently disabled
// ============================================================

// import { signOut, useSession } from 'next-auth/react';
import { User } from 'lucide-react';
// import { useState } from 'react';
// import toast from '@/shared/components/ui/toast';

/**
 * User Menu Component
 * ⚠️ CURRENTLY DISABLED - Shows placeholder when auth is off
 * 
 * To re-enable:
 * 1. Uncomment all imports
 * 2. Uncomment the original component code below
 * 3. Comment out the placeholder return
 */

export function UserMenu() {
  // ⚠️ AUTH DISABLED - Showing placeholder
  return (
    <div className="p-4 border-t border-gray-200 bg-white">
      <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
          <User className="w-5 h-5" />
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold text-gray-900">Guest User</p>
          <p className="text-xs text-gray-500">Auth Disabled</p>
        </div>
      </div>
    </div>
  );
}

/* ========== ORIGINAL COMPONENT (COMMENTED OUT) ========== */
/*
export function UserMenu() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  if (status === 'loading') {
    return (
      <div className="p-4 border-t border-gray-200">
        <div className="animate-pulse flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-300 rounded-full" />
          <div className="flex-1">
            <div className="h-4 bg-gray-300 rounded w-24 mb-2" />
            <div className="h-3 bg-gray-300 rounded w-16" />
          </div>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  const handleLogout = async () => {
    try {
      toast.loading('Signing out...');
      await signOut({ callbackUrl: '/login' });
    } catch (error: any) {
      toast.error('Failed to sign out', error);
    }
  };

  const user = session.user;
  const userRole = (user as any).role || 'Staff';
  const userName = user.name || user.email?.split('@')[0] || 'User';
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <div className="p-4 border-t border-gray-200 bg-white">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
            {user.image ? (
              <img src={user.image} alt={userName} className="w-full h-full rounded-full object-cover" />
            ) : (
              userInitial
            )}
          </div>

          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-gray-900 truncate">{userName}</p>
            <p className="text-xs text-gray-500">{userRole}</p>
          </div>

          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />

            <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
              <button
                onClick={() => {
                  setIsOpen(false);
                  toast.custom('Profile page coming soon!');
                }}
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
              >
                <User className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">My Profile</span>
              </button>

              <button
                onClick={() => {
                  setIsOpen(false);
                  toast.custom('Settings page coming soon!');
                }}
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
              >
                <Settings className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">Settings</span>
              </button>

              <div className="my-2 border-t border-gray-200" />

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-red-50 transition-colors text-red-600"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Sign Out</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
*/
