"use client";

import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import { GraduationCap } from "lucide-react";

export default function StudentLogin() {
  return (
    <Suspense>
      <LoginForm
        role="STUDENT"
        title="Student Login"
        subtitle="Enter your Student ID and password to continue."
        icon={GraduationCap}
        identifierLabel="Student ID / Code"
        identifierPlaceholder="Enter your student code"
        tone="from-[#2DD4BF] to-[#0F766E]"
        dest="/student"
      />
    </Suspense>
  );
}
