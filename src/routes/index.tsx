import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, GraduationCap, MapPin, Newspaper } from "lucide-react";

import coachingPhoto from "@/assets/coaching.jpg.asset.json";
import membershipPhoto from "@/assets/membership.jpg.asset.json";
import tournamentsPhoto from "@/assets/tournaments.jpg.asset.json";
import { ExternalButton, Panel, Section } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { club, events, holidayHours, regularHours } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Lily Yip Table Tennis Center | Dunellen, New Jersey",
      "Professional table tennis club with 24 tables on two floors. Coaching, camps, tournaments, leagues and membership in Dunellen, NJ.",
    ),
  }),
  component: Index,
});

const photoCards = [
  {
    to: "/camps-coaching",
    title: "Camps and Coaching",
    text: "All the information you need on classes, private lessons and seasonal training camps.",
    photo: coachingPhoto.url,
    alt: "Coaching session at LYTTC",
  },
  {
    to: "/tournaments-leagues",
    title: "Tournaments and Leagues",
    text: "For social and competitive players, upcoming tournaments and weekly league information!",
    photo: tournamentsPhoto.url,
    alt: "Tournament play at LYTTC",
  },
  {
    to: "/membership",
    title: "Membership",
    text: "Join our table tennis family. From casual rates to membership and discount information.",
    photo: membershipPhoto.url,
    alt: "Members at LYTTC",
  },
] as const;

const linkCards = [
  {
    to: "/field-trips-bookings",
    title: "School Field Trips & Bookings",
    text: "School and organization field trips, parties and corporate event bookings.",
    icon: GraduationCap,
  },
  {
    to: "/news",
    title: "News",
    text: "Announcements and results from the club.",
    icon: Newspaper,
  },
  {
    to: "/reserve-contact",
    title: "Reserve a Table / Contact",
    text: "Book a table online, find our hours and get in touch.",
    icon: MapPin,
  },
] as const;

function Index() {
  return (
    <>
      <section className="border-b bg-hero">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:py-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-sky">
              Dunellen, New Jersey
            </p>
            <h1 className="mt-4 text-5xl font-bold uppercase leading-[0.95] md:text-7xl">
              Lily Yip <span className="text-primary">Table Tennis</span> Center
            </h1>
            <p className="mt-6 max-w-xl text-xl text-muted-foreground">{club.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalButton href={club.bookingUrl}>Book a table</ExternalButton>
              <Button asChild variant="outline" className="font-semibold">
                <Link to="/membership">Rates & membership</Link>
              </Button>
            </div>
          </div>
          <Panel className="border-primary/60">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Notice</p>
            <h2 className="mt-2 text-3xl font-bold uppercase">Holiday hours</h2>
            <dl className="mt-5 space-y-3">
              {holidayHours.map((row) => (
                <div key={row.days} className="flex items-baseline justify-between gap-4 border-b pb-3">
                  <dt className="font-medium">{row.days}</dt>
                  <dd className="text-right font-display text-2xl font-semibold">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Regular hours
            </p>
            <dl className="mt-2 space-y-1 text-sm text-muted-foreground">
              {regularHours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt>{row.days}</dt>
                  <dd>{row.hours}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </section>

      <Section title="Upcoming events">
        <div className="grid gap-5 md:grid-cols-2">
          {events.map((event) => (
            <Panel key={event.title} className="flex flex-col">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-sky">
                <CalendarDays className="size-4" />
                {event.date}
              </p>
              <h3 className="mt-3 text-3xl font-bold uppercase leading-tight">{event.title}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{event.note}</p>
              <div className="mt-5">
                <ExternalButton href={event.href} variant="secondary">
                  {event.linkLabel}
                </ExternalButton>
              </div>
            </Panel>
          ))}
        </div>
        <div className="mt-5 grid gap-4 rounded-xl border bg-brand-blue/40 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h3 className="text-2xl font-bold uppercase">Friday Night Leagues</h3>
            <p className="mt-1 text-muted-foreground">
              Friday Night Leagues begin at 7:30pm every week. Registration fills up quickly and is first
              come, first serve.
            </p>
          </div>
          <ExternalButton href={club.leagueSignupUrl}>Sign up online</ExternalButton>
        </div>
      </Section>

      <Section title="Explore the club">
        <div className="grid gap-5 md:grid-cols-3">
          {photoCards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group overflow-hidden rounded-xl border bg-card shadow-card transition-colors hover:border-brand-sky"
            >
              <img
                src={card.photo}
                alt={card.alt}
                loading="lazy"
                className="aspect-[11/8] w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold uppercase">{card.title}</h3>
                <p className="mt-2 text-muted-foreground">{card.text}</p>
                <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-sky">
                  Read more
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {linkCards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group rounded-xl border bg-card p-6 shadow-card transition-colors hover:border-brand-sky"
            >
              <card.icon className="size-7 text-primary" />
              <h3 className="mt-4 text-2xl font-bold uppercase">{card.title}</h3>
              <p className="mt-2 text-muted-foreground">{card.text}</p>
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-sky">
                Open page
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
