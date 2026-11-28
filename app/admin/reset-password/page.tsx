import React from "react";
import type { Metadata } from "next";
import { AdminAuthTemplate } from "@/components/admin/AdminAuthTemplate";

export const metadata: Metadata = {
  title: "Reset Password",
};

export default function AdminResetPasswordPage() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  return (
    <AdminAuthTemplate
      mode="reset-password"
      supabaseConfigured={supabaseConfigured}
    />
  );
}
