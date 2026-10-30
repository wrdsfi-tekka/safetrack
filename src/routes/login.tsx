import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard } from "@/components/site/AuthCard";
import { pageMeta } from "@/components/site/InfoPage";

export const Route = createFileRoute("/login")({
  head: () => pageMeta("Sign in", "Sign in to your SafeTrack account."),
  component: () => (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to your SafeTrack account."
      submit="Sign in"
      fields={[
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
      ]}
      footer={<><Link to="/forgot-password" className="text-primary">Forgot password?</Link> · <Link to="/register" className="text-primary">Create account</Link></>}
    />
  ),
});
