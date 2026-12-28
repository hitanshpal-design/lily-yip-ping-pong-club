import { createFileRoute } from "@tanstack/react-router";

import { PageHero, Panel, Section } from "@/components/site/blocks";
import { newsPosts, type NewsBlock } from "@/lib/news";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: pageMeta(
      "News | Lily Yip Table Tennis Center",
      "Announcements, results and updates from Lily Yip Table Tennis Center.",
    ),
  }),
  component: News,
});

function Block({ block }: { block: NewsBlock }) {
  if (typeof block === "string") {
    return <p className="mt-3 text-muted-foreground">{block}</p>;
  }
  return (
    <ul className="mt-3 space-y-1 text-muted-foreground">
      {block.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

function News() {
  return (
    <>
      <PageHero eyebrow="From the club" title="News">
        Announcements, results and updates from LYTTC.
      </PageHero>
      <Section>
        <div className="grid gap-6">
          {newsPosts.map((post) => {
            const lead = post.blocks.slice(0, 2);
            const rest = post.blocks.slice(2);
            const cover = post.images[0];
            return (
              <Panel key={post.id} className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                {cover ? (
                  <img
                    src={cover.src}
                    alt={cover.alt}
                    loading="lazy"
                    className="aspect-[8/5] w-full rounded-lg border object-cover"
                  />
                ) : (
                  <div className="hidden rounded-lg border border-dashed md:block" aria-hidden="true" />
                )}
                <article className="min-w-0">
                  <p className="text-sm font-semibold uppercase tracking-wide text-brand-sky">{post.date}</p>
                  <h2 className="mt-2 text-3xl font-bold uppercase leading-tight">{post.title}</h2>
                  {lead.map((block, index) => (
                    <Block key={index} block={block} />
                  ))}
                  {rest.length > 0 ? (
                    <details className="mt-4">
                      <summary className="cursor-pointer text-sm font-semibold text-brand-sky">
                        Read the full post
                      </summary>
                      {rest.map((block, index) => (
                        <Block key={index} block={block} />
                      ))}
                      {post.images.slice(1).map((image) => (
                        <img
                          key={image.src}
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          className="mt-4 w-full rounded-lg border"
                        />
                      ))}
                    </details>
                  ) : null}
                  {post.links.length > 0 ? (
                    <ul className="mt-4 space-y-1 text-sm">
                      {post.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-brand-sky underline-offset-4 hover:underline"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </Panel>
            );
          })}
        </div>
      </Section>
    </>
  );
}
