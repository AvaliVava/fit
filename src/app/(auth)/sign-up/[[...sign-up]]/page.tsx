// src/app/(auth)/sign-up/[[...sign-up]]/page.tsx

import { SignUp } from "@clerk/nextjs";

const SignUpPage = () => {
  return (
    <main className="flex h-screen w-full items-center justify-center">
      {/* FIX: Add the afterSignUpUrl prop */}
      <SignUp afterSignUpUrl="/generate-program" />
    </main>
  );
};
export default SignUpPage;