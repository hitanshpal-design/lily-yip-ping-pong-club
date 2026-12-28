import { createFileRoute } from "@tanstack/react-router";

import coachingPhoto from "@/assets/coaching.jpg.asset.json";
import { ExternalButton, PageHero, Panel, Section, ToBeAdded } from "@/components/site/blocks";
import { pageMeta } from "@/lib/seo";
import { club, events } from "@/lib/site";

export const Route = createFileRoute("/camps-coaching")({
  head: () => ({
    meta: pageMeta(
      "Camps & Coaching | Lily Yip Table Tennis Center",
      "Group classes, training squads, private lessons, the after school program and seasonal training camps at LYTTC.",
    ),
  }),
  component: CampsCoaching,
});

const programs = [
  {
    name: "Beginner’s Program (Under 500)",
    description: null,
    times: ["Beginner I: Sunday 1:30pm – 3:00pm", "Beginner II: Sunday 3:30pm – 5:00pm"],
    member: "$40 per class or 10-class block for $375",
    nonMember: "$50 per class",
  },
  {
    name: "Intermediate Program (Under 1000-1400)",
    description:
      "Starting in 2018 we are now offering a new training squad for players rated under 1000 to focus on developing talented young players towards being able to perform in tournaments and advance their skills. This class is also a stepping stone into the Advanced High Performance group.",
    times: ["Saturday 4:00pm – 6:30pm"],
    member: "$45 per class or 10-class block for $405",
    nonMember: "$55 per class",
  },
  {
    name: "Advanced High Performance Program",
    description:
      "The LYTTC High Performance Program was established in January 2014 and has continued to offer the highest quality training for developing competitive players since.",
    times: ["Saturday 1:00pm – 3:30pm", "Thursday 7:00pm – 9:00pm"],
    member: "$45 per class or 10 class block for $405",
    nonMember: "$55 per class",
  },
] as const;

const topPlayers = [
  "Cory Eider – 2013 US National Men’s Finalist, 2014 US National Doubles Champion",
  "Alex Averin – 2350 Top Player in New Jersey",
  "Jayden Zhou – 2450 – one of the top Junior Boys in the US Under 18 years old",
  "Sushant/Nishant Lebaka, Aditya Sareen, Ainish Dassarma, Darius Fahimi…and more players all over 2000",
] as const;

function CampsCoaching() {
  const winterCamp = events[0];

  return (
    <>
      <PageHero eyebrow="Train with us" title="Camps & Coaching">
        All the information you need on classes, private lessons and seasonal training camps.
      </PageHero>

      <Section title="Seasonal and holiday training camps">
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel className="border-primary/60">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-sky">{winterCamp.date}</p>
            <h3 className="mt-2 text-3xl font-bold uppercase">{winterCamp.title}</h3>
            <p className="mt-2 text-muted-foreground">
              2026 Winter Camp will take place Dec 28-30 – 3 days, Monday thru Wednesday.
            </p>
            <div className="mt-5">
              <ExternalButton href={winterCamp.href}>{winterCamp.linkLabel}</ExternalButton>
            </div>
          </Panel>
          <Panel>
            <h3 className="text-3xl font-bold uppercase">Summer Camp</h3>
            <p className="mt-2 text-muted-foreground">
              LYTTC host seasonal camps with a 10-week Summer Camp as one of our main calendar events. We
              also host mini-camps over long weekends and public holidays.
            </p>
            <p className="mt-3 text-muted-foreground">
              The 2026 Summer Camp was scheduled as a 10-week camp from June 22, 2026 thru Sep 2, 2026.
            </p>
            <div className="mt-5">
              <ExternalButton
                href="https://lyttc.wordpress.com/wp-content/uploads/2026/04/2026-lyttc-summer-camp-2026.pdf"
                variant="secondary"
              >
                LYTTC Summer Camp 2026 (PDF)
              </ExternalButton>
            </div>
            <ToBeAdded what="Next summer camp dates and registration" />
          </Panel>
        </div>
      </Section>

      <Section title="Group classes and training squads">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
          <img
            src={coachingPhoto.url}
            alt="Coaching session at LYTTC"
            loading="lazy"
            className="aspect-[3/2] w-full rounded-xl border object-cover"
          />
          <div>
            <p className="text-lg text-muted-foreground">
              The club has a schedule of group classes for beginner and intermediate kids and developing
              adult players which focuses on teaching and enhancing basic techniques and skills as well as
              our high performance training groups.
            </p>
            <div className="mt-5">
              <ExternalButton href={club.groupScheduleUrl}>
                2026 Fall – 2027 Spring group class schedule (PDF)
              </ExternalButton>
            </div>
          </div>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {programs.map((program) => (
            <Panel key={program.name} className="flex flex-col">
              <h3 className="text-2xl font-bold uppercase leading-tight">{program.name}</h3>
              {program.description ? (
                <p className="mt-3 text-sm text-muted-foreground">{program.description}</p>
              ) : null}
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-brand-sky">Time</dt>
                  {program.times.map((time) => (
                    <dd key={time} className="mt-1">
                      {time}
                    </dd>
                  ))}
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-brand-sky">Member cost</dt>
                  <dd className="mt-1">{program.member}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-brand-sky">Non-member cost</dt>
                  <dd className="mt-1">{program.nonMember}</dd>
                </div>
              </dl>
            </Panel>
          ))}
        </div>
        <Panel className="mt-5">
          <h3 className="text-2xl font-bold uppercase">About the High Performance squad</h3>
          <p className="mt-3 text-muted-foreground">
            Squad training features members of the US National Mini-Cadet, Cadet and Junior teams, and our
            clubs training partners, along with oversight from head coaches. Training ranges from focusing
            on technique, footwork drills, tactical exercises and different training sessions including
            table exercises, multi-ball, physical training sessions and blocks of matchplay (team matches,
            ladders, competitions etc.)
          </p>
          <h4 className="mt-5 text-sm font-semibold uppercase tracking-wide text-brand-sky">
            Top players in the squad
          </h4>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            {topPlayers.map((player) => (
              <li key={player} className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{player}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </Section>

      <Section title="Private lessons and after school">
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel>
            <h3 className="text-2xl font-bold uppercase">Private Coaching Lessons</h3>
            <p className="mt-3 text-muted-foreground">
              Lily Yip Table Tennis Center have a full-time team of strong and very capable coaches to help
              you develop your game no matter what your level.
            </p>
            <ToBeAdded what="Coach list and private lesson rates" />
          </Panel>
          <Panel>
            <h3 className="text-2xl font-bold uppercase">After School Program</h3>
            <p className="mt-3 text-muted-foreground">
              The After School Program is one of LYTTC’s regular training sessions from 4pm-6pm daily during
              the week. Training involves time with coaches and organized practice with the group.
            </p>
            <ToBeAdded what="After School Program pricing and registration" />
          </Panel>
        </div>
      </Section>
    </>
  );
}
