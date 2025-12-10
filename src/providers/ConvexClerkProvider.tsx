// src/providers/ConvexClerkProvider.tsx

"use client";

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

function ConvexClerkProvider({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
        publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}
        // 🚨 CRITICAL FIXES FOR ROUTING 🚨
        signInUrl="/sign-in"
        signUpUrl="/sign-up"
        // ---------------------------------
        // Keep your existing appearance styling:
        appearance={{
            // ... (Your existing appearance code here) ...
        }}
    >
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

export default ConvexClerkProvider;