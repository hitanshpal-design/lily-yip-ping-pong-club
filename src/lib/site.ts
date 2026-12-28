export const club = {
  name: "Lily Yip Table Tennis Center",
  shortName: "LYTTC",
  intro: "A professional table tennis club with 24 tables on two floors.",
  addressLines: ["370 North Avenue", "Dunellen, New Jersey 08812"],
  mapQuery: "370 North Avenue, Dunellen, New Jersey 08812",
  phone: "732-200-5820",
  phoneHref: "tel:+17322005820",
  email: "lyttc2017@gmail.com",
  facebook: "https://www.facebook.com/Lily-Yip-Table-Tennis-Center-177643155589183/",
  bookingUrl: "https://square.site/book/690K51MQ35363/lily-yip-table-tennis-center-dunellen-nj",
  leagueSignupUrl:
    "https://book.squareup.com/appointments/3hskwkvq89g5l1/location/690K51MQ35363/services/PEKIOLFRNMRBW3JZPFSJQGZV",
  membershipFormUrl:
    "https://lyttc.wordpress.com/wp-content/uploads/2024/12/lyttc-2024-membership-form-1.pdf",
  groupScheduleUrl:
    "https://lyttc.wordpress.com/wp-content/uploads/2026/08/2026-new-lyttc-group-class-schedule.pdf",
  joolaUrl: "http://www.joolausa.com",
} as const;

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/camps-coaching", label: "Camps & Coaching" },
  { to: "/tournaments-leagues", label: "Tournaments & Leagues" },
  { to: "/membership", label: "Membership" },
  { to: "/field-trips-bookings", label: "Field Trips & Bookings" },
  { to: "/news", label: "News" },
  { to: "/reserve-contact", label: "Reserve / Contact" },
] as const;

export const regularHours = [
  { days: "Monday – Friday", hours: "4:00pm – 10:30pm" },
  { days: "Saturday", hours: "9am – 7pm" },
  { days: "Sunday", hours: "9am – 6pm" },
] as const;

export const holidayHours = [
  { days: "Dec 27", hours: "9am – 6pm" },
  { days: "Dec 28 – 31", hours: "4pm – 10:30pm" },
] as const;

export const events = [
  {
    title: "LYTTC Winter Camp 2026",
    date: "Dec 28 – 30, 2026",
    note: "3 days, Monday through Wednesday.",
    linkLabel: "Camp flyer (PDF)",
    href: "https://lyttc.wordpress.com/wp-content/uploads/2026/12/lyttc-winter-camp-2026.pdf",
  },
  {
    title: "Barry Dattel Memorial Open",
    date: "Jan 23 – 24, 2027",
    note: "Next USATT tournament. New Hardbat event added on Saturday, Jan 23 at 4pm.",
    linkLabel: "Entry form (PDF)",
    href: "https://lyttc.wordpress.com/wp-content/uploads/2026/12/1_barry-dattel-memorial-open-2027-1.pdf",
  },
] as const;
