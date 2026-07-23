import { SignIn } from '@clerk/nextjs';

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0f1117]">
      <SignIn forceRedirectUrl="/dashboard" />
    </div>
  );
}
