import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { LogOut, Sparkles } from "lucide-react";
import { useState } from "react";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [{ title: "Dashboard — SeDigitalHub" }],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    await signOut();
    navigate({ to: "/" });
  };

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ?? user?.email?.split("@")[0] ?? "there";

  return (
    <div className="flex min-h-dvh items-center justify-center bg-white px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-glow sm:p-10"
      >
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
          <Sparkles className="size-6" />
        </span>

        <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-ink">
          Welcome, {displayName}
        </h1>
        <p className="mt-2 text-sm text-subtle">You're signed in to SeDigitalHub.</p>

        <div className="mt-6 rounded-2xl border border-border bg-surface px-5 py-4 text-left text-sm">
          <p className="text-subtle">Email</p>
          <p className="font-medium text-ink">{user?.email}</p>
        </div>

        <Button
          onClick={handleLogout}
          disabled={signingOut}
          variant="outline"
          className="mt-8 w-full gap-2 rounded-full border-border py-2.5"
        >
          <LogOut className="size-4" />
          {signingOut ? "Logging out…" : "Log out"}
        </Button>
      </motion.div>
    </div>
  );
}
