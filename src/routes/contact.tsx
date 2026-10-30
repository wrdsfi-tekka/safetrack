import { createFileRoute } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { PublicLayout, PageHero } from "@/components/site/PublicLayout";
import { pageMeta } from "@/components/site/InfoPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Contact", "Talk to the SafeTrack team about families, organizations or security."),
  component: Contact,
});

function Contact() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.info("Messaging isn't connected yet", { description: "Your message was not sent." });
  };
  return (
    <PublicLayout>
      <PageHero eyebrow="Contact" title="Talk to us">Questions about families, organizations or security? We'd love to hear from you.</PageHero>
      <section className="mx-auto max-w-xl px-4 py-16">
        <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-card p-6">
          <div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" required maxLength={100} /></div>
          <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" required maxLength={255} /></div>
          <div className="space-y-1.5"><Label htmlFor="message">Message</Label><Textarea id="message" required maxLength={2000} rows={5} /></div>
          <Button type="submit" className="w-full">Send message</Button>
        </form>
      </section>
    </PublicLayout>
  );
}
