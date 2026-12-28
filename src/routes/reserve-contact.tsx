import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Mail, MapPin, Phone } from "lucide-react";

import { ExternalButton, PageHero, Panel, Section } from "@/components/site/blocks";
import { pageMeta } from "@/lib/seo";
import { club, holidayHours, regularHours } from "@/lib/site";

export const Route = createFileRoute("/reserve-contact")({
  head: () => ({
    meta: pageMeta(
      "Reserve a Table & Contact | Lily Yip Table Tennis Center",
      "Book a table online and find the address, phone, email and opening hours of Lily Yip Table Tennis Center.",
    ),
  }),
  component: ReserveContact,
});

function ReserveContact() {
  return (
    <>
      <PageHero eyebrow="Visit us" title="Reserve a Table / Contact">
        Head to the Table Reservation System to book a table now.
        <div className="mt-6">
          <ExternalButton href={club.bookingUrl}>Book a table</ExternalButton>
        </div>
      </PageHero>

      <Section title="Contact">
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel>
            <ul className="space-y-5">
              <li className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                <span>
                  {club.addressLines[0]}
                  <br />
                  {club.addressLines[1]}
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-primary" />
                <a href={club.phoneHref} className="hover:text-brand-sky">
                  {club.phone}
                </a>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 size-5 shrink-0 text-primary" />
                <a href={`mailto:${club.email}`} className="break-all hover:text-brand-sky">
                  {club.email}
                </a>
              </li>
              <li className="flex gap-4">
                <Facebook className="mt-1 size-5 shrink-0 text-primary" />
                <a href={club.facebook} target="_blank" rel="noreferrer" className="hover:text-brand-sky">
                  Lily Yip Table Tennis Center on Facebook
                </a>
              </li>
            </ul>
          </Panel>
          <Panel>
            <h3 className="text-2xl font-bold uppercase">Regular hours</h3>
            <dl className="mt-4 space-y-2">
              {regularHours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4 border-b pb-2">
                  <dt className="text-muted-foreground">{row.days}</dt>
                  <dd className="font-medium">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-6 text-2xl font-bold uppercase text-primary">Holiday hours</h3>
            <dl className="mt-4 space-y-2">
              {holidayHours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4 border-b pb-2">
                  <dt className="text-muted-foreground">{row.days}</dt>
                  <dd className="font-medium">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </Section>

      <Section title="Find us">
        <iframe
          title="Map of Lily Yip Table Tennis Center"
          src={`https://www.google.com/maps?q=${encodeURIComponent(club.mapQuery)}&output=embed`}
          loading="lazy"
          className="h-80 w-full rounded-xl border"
        />
      </Section>
    </>
  );
}
