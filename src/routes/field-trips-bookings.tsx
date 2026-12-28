import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { BulletList, PageHero, Panel, Section, ToBeAdded } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { club } from "@/lib/site";

export const Route = createFileRoute("/field-trips-bookings")({
  head: () => ({
    meta: pageMeta(
      "School Field Trips & Bookings | Lily Yip Table Tennis Center",
      "School and organization field trips, parties and corporate event bookings at LYTTC in Dunellen, New Jersey.",
    ),
  }),
  component: FieldTrips,
});

function CallButton() {
  return (
    <Button asChild className="mt-6 font-semibold">
      <a href={club.phoneHref}>
        <Phone className="size-4" />
        Call {club.phone}
      </a>
    </Button>
  );
}

function FieldTrips() {
  return (
    <>
      <PageHero eyebrow="Groups & events" title="School Field Trips & Bookings">
        With our 24 tables and 2 floor professional club layout we have in the past catered for many school
        trips, some of over 100 students.
      </PageHero>

      <Section title="School and organization field trips">
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel>
            <h3 className="text-2xl font-bold uppercase">A standard field trip</h3>
            <BulletList
              items={[
                "A basic exhibition and explanation of rules",
                "Open play and practice with coaches to teach basic grip, serve and stroke skills",
                "A single elimination tournament for all individuals participating (prizes for top 4)",
              ]}
            />
          </Panel>
          <Panel>
            <h3 className="text-2xl font-bold uppercase">Also available</h3>
            <BulletList
              items={[
                "A brief explanation to students about Ping Pong Diplomacy, a historic event in global politics and the sport of table tennis",
                "Catered lunch for all students and staff",
              ]}
            />
          </Panel>
        </div>
        <p className="mt-5 text-muted-foreground">
          Please call {club.phone} to organize your school’s field trip today, prices vary depending on each
          school or organization’s activities.
        </p>
        <CallButton />
      </Section>

      <Section title="Parties and corporate / event bookings">
        <Panel>
          <p className="text-muted-foreground">
            The Lily Yip Table Tennis Center are pleased to offer bookings for parties and special
            events/corporate competitions. We offer the services of our 2nd floor facilities for private
            bookings. The second floor features:
          </p>
          <BulletList
            items={[
              "Full table tennis facilities, 12 tables, professional lighting and flooring",
              "Large table and chairs for meetings",
              "Fridge/Freezer/Microwave for catering purposes",
              "Karaoke and PA System",
              "Big Screen Projector",
            ]}
          />
          <p className="mt-5 text-muted-foreground">
            For all inquiries and further information for bookings please call {club.phone}.
          </p>
          <CallButton />
          <ToBeAdded what="Photos of field trips and the second floor" />
        </Panel>
      </Section>
    </>
  );
}
