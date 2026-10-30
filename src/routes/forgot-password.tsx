import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard } from "@/components/site/AuthCard";
import { pageMeta } from "@/components/site/InfoPage";

export const Route = createFileRoute("/forgot-password")({
  head: () => pageMeta("Reset password", "Reset your SafeTrack password."),
  component: () => (
    <AuthCard
      title="Reset your password"
      subtitle="We'll email you a reset link."
      submit="Send reset link"
      fields={[{ name: "email", label: "Email", type: "email", autoComplete: "email" }]}
      footer={<Link to="/login" className="text-primary">Back to sign in</Link>}
    />
  ),
});
