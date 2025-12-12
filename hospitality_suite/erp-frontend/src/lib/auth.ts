import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

/**
 * NextAuth Configuration
 * Handles authentication for the Hospitality ERP
 * 
 * Providers:
 * - Credentials (email/password)
 * - TODO: Add OAuth providers (Google, Microsoft) later
 */

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required');
        }

        try {
          // Replace with real Frappe API call
          const response = await fetch(`${process.env.FRAPPE_API_URL || 'http://localhost:8000'}/api/method/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              usr: credentials.email,
              pwd: credentials.password,
            }),
          });

          if (!response.ok) {
            throw new Error('Invalid credentials');
          }

          const data = await response.json();

          // Return user object
          return {
            id: data.message.user || credentials.email,
            email: credentials.email,
            name: data.message.full_name || credentials.email.split('@')[0],
            role: data.message.role || 'Staff', // Default role
            image: data.message.user_image || null,
          };
        } catch (error: any) {
          // Enterprise Grade: No mock fallback. Auth failure is auth failure.
          console.error('Auth Failed:', error);
          throw new Error('Invalid email or password');
        }
      },
    }),
  ],
  
  callbacks: {
    async jwt({ token, user }) {
      // Add user info to JWT token
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = (user as any).role;
        token.image = user.image;
      }
      return token;
    },
    
    async session({ session, token }) {
      // Add user info to session
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        (session.user as any).role = token.role;
        session.user.image = token.image as string | null;
      }
      return session;
    },
  },
  
  pages: {
    signIn: '/login',
    error: '/login',
  },
  
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  
  secret: process.env.NEXTAUTH_SECRET || 'development-secret-change-in-production',
};
