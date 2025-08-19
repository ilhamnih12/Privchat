import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SignUpForm } from "@/components/auth/signup-form";
import { Icons } from "@/components/icons";

export default function SignUpPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative bg-background">
      <Button asChild variant="ghost" className="absolute top-4 left-4">
        <Link href="/">
          <ChevronLeft className="w-4 h-4 mr-2" />
          Home
        </Link>
      </Button>
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center text-center mb-8">
            <Icons.logo className="h-16 w-16 text-primary mb-4" />
            <h1 className="text-3xl font-bold">Create your PrivChat Account</h1>
            <p className="text-muted-foreground">Join us with a quick, secure, AI-powered sign up.</p>
        </div>
        <SignUpForm />
      </div>
    </div>
  );
}
