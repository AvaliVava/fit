// src/app/(auth)/sign-in/[[...sign-in]]/page.tsx

import { SignIn } from "@clerk/nextjs";

const SignInPage = () => {
  return (
    <main className="flex h-screen w-full items-center justify-center">
      {/* FIX: Add the afterSignInUrl prop */}
      <SignIn afterSignInUrl="/generate-program" />
    </main>
  );
};
export default SignInPage;
