import React from "react";
import type { Metadata } from "next";
import { AdminAuthTemplate } from "@/components/admin/AdminAuthTemplate";

export const metadata: Metadata = {
  title: "Admin Sign In",
};

export default function AdminLoginPage() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  return <AdminAuthTemplate mode="login" supabaseConfigured={supabaseConfigured} />;
}
