import { createFileRoute } from "@tanstack/react-router";

import tournamentsPhoto from "@/assets/tournaments.jpg.asset.json";
import { BulletList, ExternalButton, PageHero, Panel, Section, ToBeAdded } from "@/components/site/blocks";
import { pageMeta } from "@/lib/seo";
import { club, events } from "@/lib/site";

export const Route = createFileRoute("/tournaments-leagues")({
  head: () => ({
    meta: pageMeta(
      "Tournaments & Leagues | Lily Yip Table Tennis Center",
      "Upcoming USATT tournaments and the weekly Friday Night League at LYTTC in Dunellen, New Jersey.",
    ),
  }),
  component: TournamentsLeagues,
});

const uploads = "https://lyttc.wordpress.com/wp-content/uploads";

const schedule2026 = [
  {
    name: "LYTTC August Open 2026",
    details: ["August 8-9, 2026 (Sat/Sun)", "Over $5000 in prize money"],
    href: `${uploads}/2026/07/8_lyttc-august-open-2026.pdf`,
  },
  {
    name: "Si & Patty Wasserman Junior Open",
    details: [
      "October 8-10, 2026 (3-day tournament)",
      "Includes Junior age events, Senior events, Singles, Doubles",
      "Over $15k in prizes",
    ],
    href: null,
  },
  {
    name: "LYTTC November Open",
    details: ["November 14-15, 2026 (Sat/Sun)"],
    href: null,
  },
] as const;

const leagueCosts = [
  { who: "Non-Members", cost: "$20" },
  { who: "Monthly Members", cost: "$15" },
  { who: "Annual Members", cost: "$10" },
] as const;

const results = [
  { label: "2020 Hu Zhiyu Cup – Giant RR", href: "https://www.omnipong.com/T-tourney.asp?t=103&r=1717" },
  { label: "2020 LYTTC Giant RR September Open – U1900", href: `${uploads}/2020/09/u1900-rr-results.pdf` },
  {
    label: "2020 LYTTC Giant RR September Open – O1900, U2500",
    href: `${uploads}/2020/09/o1900-sept-open-results.pdf`,
  },
  { label: "2018 LYTTC March Open", href: "https://sportfist.com/TableTennis/Usatt/Results/Results/Sdt/250" },
  { label: "2018 AIG Cup", href: "https://sportfist.com/TableTennis/Usatt/Results/Results/Sdt/227" },
  {
    label: "2018 Barry Dattel Memorial Open",
    href: "https://sportfist.com/TableTennis/Usatt/Results/Results/Sdt/134",
  },
  {
    label: "2017 LYTTC August Open",
    href: "http://www.teamusa.org/USA-Table-Tennis/Features/2017/August/08/Sharon-Alguetti-a-Class-Act-in-LYTTC-August-Open-Final",
  },
  {
    label: "2017 LYTTC Northeast June Open",
    href: "http://www.teamusa.org/USA-Table-Tennis/Features/2017/June/19/Big-Guns-Showdown-at-LYTTC-June-Open",
  },
] as const;

function TournamentsLeagues() {
  const open = events[1];

  return (
    <>
      <PageHero eyebrow="Compete" title="Tournaments & Leagues">
        For social and competitive players, upcoming tournaments and weekly league information!
      </PageHero>

      <Section title="Next USATT tournament">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-stretch">
          <Panel className="flex flex-col justify-center border-primary/60">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-sky">{open.date}</p>
            <h3 className="mt-2 text-4xl font-bold uppercase leading-tight">{open.title}</h3>
            <p className="mt-3 text-lg text-muted-foreground">
              New Hardbat event added on Saturday, Jan 23 at 4pm!
            </p>
            <div className="mt-6">
              <ExternalButton href={open.href}>{open.linkLabel}</ExternalButton>
            </div>
          </Panel>
          <img
            src={tournamentsPhoto.url}
            alt="Tournament play at LYTTC"
            className="aspect-[8/5] h-full w-full rounded-xl border object-cover"
          />
        </div>
      </Section>

      <Section title="Friday Night League">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <Panel>
            <p className="text-muted-foreground">
              LYTTC hosts a weekly individual Elite league on Friday Nights starting at 7:30pm, in the
              format of a giant RR of 8 players per division.
            </p>
            <p className="mt-3 font-medium">The Friday Night League has a 48-person limit.</p>
            <p className="mt-3 text-muted-foreground">
              Entries will be taken on a first come, first serve basis, and must be pre-paid online.
            </p>
            <BulletList
              items={[
                "Select the Membership option that applies to you (membership status will be verified by LYTTC)",
                "Enter payment information & receive confirmation",
              ]}
            />
            <p className="mt-4 text-muted-foreground">
              All matches are processed for USATT League Ratings, each week there is promotion/relegation of
              Division first/last place.
            </p>
            <div className="mt-6">
              <ExternalButton href={club.leagueSignupUrl}>Sign up online</ExternalButton>
            </div>
          </Panel>
          <Panel>
            <h3 className="text-2xl font-bold uppercase">League night costs</h3>
            <dl className="mt-4 space-y-3">
              {leagueCosts.map((row) => (
                <div key={row.who} className="flex items-baseline justify-between gap-4 border-b pb-3">
                  <dt className="text-muted-foreground">{row.who}</dt>
                  <dd className="font-display text-3xl font-bold">{row.cost}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </Section>

      <Section title="2026 tournament schedule">
        <div className="grid gap-5 md:grid-cols-3">
          {schedule2026.map((item) => (
            <Panel key={item.name} className="flex flex-col">
              <h3 className="text-2xl font-bold uppercase leading-tight">{item.name}</h3>
              <div className="flex-1">
                <BulletList items={item.details} />
              </div>
              {item.href ? (
                <div className="mt-5">
                  <ExternalButton href={item.href} variant="secondary">
                    Entry form (PDF)
                  </ExternalButton>
                </div>
              ) : null}
            </Panel>
          ))}
        </div>
        <ToBeAdded what="Full 2027 tournament schedule" />
      </Section>

      <Section title="Past results">
        <Panel>
          <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
            {results.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-sky underline-offset-4 hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Panel>
      </Section>
    </>
  );
}
