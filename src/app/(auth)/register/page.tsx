import { RegisterForm } from "@/components/auth/register-form"
import { AppLogo } from "@/components/shared/app-logo"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
       <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#F2D9E2_1px,transparent_1px)] dark:bg-[radial-gradient(#3c1e3a_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
            <AppLogo />
        </div>
        <RegisterForm />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-primary hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}
