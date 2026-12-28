import { createFileRoute } from "@tanstack/react-router";

import membershipPhoto from "@/assets/membership.jpg.asset.json";
import { ExternalButton, PageHero, Panel, Section } from "@/components/site/blocks";
import { pageMeta } from "@/lib/seo";
import { club } from "@/lib/site";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: pageMeta(
      "Membership & Rates | Lily Yip Table Tennis Center",
      "Walk-in fees, annual and monthly membership rates and member discounts at Lily Yip Table Tennis Center.",
    ),
  }),
  component: Membership,
});

const annual = [
  { name: "Juniors, College Students, Seniors (over 65)", price: "$475", popular: true },
  { name: "Basic Adult", price: "$595", popular: true },
  { name: "Parent and Child", price: "$845", popular: false },
  { name: "Family", price: "$945", popular: false },
  { name: "Weekend Adult", price: "$495", popular: false },
  { name: "Premium Adult (includes 10 more lessons)", price: "$1095", popular: false },
] as const;

function Membership() {
  return (
    <>
      <PageHero eyebrow="Join the club" title="Rates & Membership">
        The Lily Yip Table Tennis Center welcomes all new players and table tennis enthusiasts and strives
        to provide memberships to apply to players from all backgrounds. We welcome you to join our table
        tennis family here in New Jersey!
      </PageHero>

      <Section title="Walk-in fees">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
          <div className="grid gap-5 sm:grid-cols-2">
            <Panel>
              <p className="font-display text-5xl font-bold">$10</p>
              <p className="mt-2 text-muted-foreground">Up to 1 hour</p>
            </Panel>
            <Panel>
              <p className="font-display text-5xl font-bold">$15</p>
              <p className="mt-2 text-muted-foreground">Per day</p>
            </Panel>
          </div>
          <img
            src={membershipPhoto.url}
            alt="Members at LYTTC"
            className="aspect-[20/9] w-full rounded-xl border object-cover"
          />
        </div>
      </Section>

      <Section title="Annual membership">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {annual.map((plan) => (
            <Panel key={plan.name} className={plan.popular ? "border-primary/70" : ""}>
              {plan.popular ? (
                <p className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                  Most popular
                </p>
              ) : null}
              <h3 className="text-2xl font-bold uppercase leading-tight">{plan.name}</h3>
              <p className="mt-4 font-display text-5xl font-bold">
                {plan.price}
                <span className="ml-1 text-lg font-semibold text-muted-foreground">/ year</span>
              </p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section title="Monthly membership">
        <div className="grid gap-5 md:grid-cols-2">
          <Panel>
            <h3 className="text-2xl font-bold uppercase">Adults</h3>
            <p className="mt-4 font-display text-5xl font-bold">
              $80<span className="ml-1 text-lg font-semibold text-muted-foreground">/ month</span>
            </p>
            <p className="mt-2 text-muted-foreground">$400 for 6 months</p>
          </Panel>
          <Panel>
            <h3 className="text-2xl font-bold uppercase">Juniors and College Students</h3>
            <p className="mt-4 font-display text-5xl font-bold">
              $60<span className="ml-1 text-lg font-semibold text-muted-foreground">/ month</span>
            </p>
            <p className="mt-2 text-muted-foreground">$300 for 6 months</p>
          </Panel>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Student memberships are available only to individuals age 24 and under who are full-time students.
          Students must include proof of enrollment and full-time status with application. Junior
          memberships are for youth under age 18.
        </p>
        <div className="mt-6">
          <ExternalButton href={club.membershipFormUrl}>Membership form (PDF)</ExternalButton>
        </div>
      </Section>

      <Section title="Joola store">
        <Panel>
          <p className="text-muted-foreground">
            LYTTC Members can also receive up to 10% discount on Joola products stocked in the club’s own
            equipment store. We stock most Joola equipment and are capable of ordering in products to meet
            your needs.
          </p>
          <p className="mt-3 text-muted-foreground">
            We are happy to be partnered with such a high quality brand which has supported our club,
            coaches and players for many years.
          </p>
          <div className="mt-5">
            <ExternalButton href={club.joolaUrl} variant="secondary">
              joolausa.com
            </ExternalButton>
          </div>
        </Panel>
      </Section>
    </>
  );
}
