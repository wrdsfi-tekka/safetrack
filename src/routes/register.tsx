import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard } from "@/components/site/AuthCard";
import { pageMeta } from "@/components/site/InfoPage";

export const Route = createFileRoute("/register")({
  head: () => pageMeta("Create account", "Create a SafeTrack account for your family or organization."),
  component: () => (
    <AuthCard
      title="Create your account"
      subtitle="For families and organizations."
      submit="Create account"
      fields={[
        { name: "name", label: "Full name", autoComplete: "name" },
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "new-password", minLength: 8 },
      ]}
      footer={<>Already have an account? <Link to="/login" className="text-primary">Sign in</Link></>}
    />
  ),
});
