'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Shield } from 'lucide-react';

export default function UsersPage() {
  return (
    <ModuleComingSoon
      icon={Shield}
      moduleName="Users & Permissions"
      description="Manage users, roles, and permissions with granular access control and security features."
      estimatedCompletion="Q2 2026"
      features={[
        'User Management',
        'Role-Based Access Control',
        'Permission Rules',
        'User Groups',
        'Password Policies',
        'Two-Factor Authentication',
        'Session Management',
        'Access Log',
        'User Permissions Manager',
        'Role Permissions Matrix',
        'Document-Level Permissions',
        'Field-Level Permissions'
      ]}
      relatedModules={[
        { name: 'Settings', href: '/settings' },
        { name: 'Setup', href: '/setup' },
        { name: 'HR', href: '/hr' }
      ]}
    />
  );
}

