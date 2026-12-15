"use client";

import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import { ShieldCheck } from "lucide-react";

export default function AdminLogin() {
  return (
    <Suspense>
      <LoginForm
        role="ADMIN"
        title="Admin Login"
        subtitle="Sign in to manage Bismi College."
        icon={ShieldCheck}
        identifierLabel="Email Address"
        identifierPlaceholder="Enter your email"
        tone="from-[#F4C76A] to-[#D9A441]"
        dest="/admin"
      />
    </Suspense>
  );
}
