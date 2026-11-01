import { PublicLayout, PageHero, FeatureGrid } from "@/components/site/PublicLayout";

type Item = { icon: React.ComponentType<{ className?: string }>; title: string; body: string };

export function InfoPage({ eyebrow, title, intro, items }: { eyebrow: string; title: string; intro: string; items: Item[] }) {
  return (
    <PublicLayout>
      <PageHero eyebrow={eyebrow} title={title}>{intro}</PageHero>
      <section className="mx-auto max-w-6xl px-4 py-16"><FeatureGrid items={items} /></section>
    </PublicLayout>
  );
}

export const pageMeta = (title: string, description: string) => ({
  meta: [
    { title: `${title} · SafeTrack` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} · SafeTrack` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
