import { Link } from "@tanstack/react-router";
import { Facebook, Mail, MapPin, Phone } from "lucide-react";

import icon from "@/assets/lyttc-icon.jpg.asset.json";
import { club, navItems, regularHours } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={icon.url}
              alt=""
              width={56}
              height={56}
              loading="lazy"
              className="size-14 rounded-md object-cover"
            />
            <p className="font-display text-2xl font-semibold leading-tight">{club.name}</p>
          </div>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-sky" />
              <span>
                {club.addressLines[0]}
                <br />
                {club.addressLines[1]}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand-sky" />
              <a href={club.phoneHref} className="hover:text-foreground">
                {club.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand-sky" />
              <a href={`mailto:${club.email}`} className="break-all hover:text-foreground">
                {club.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Facebook className="mt-0.5 size-4 shrink-0 text-brand-sky" />
              <a href={club.facebook} target="_blank" rel="noreferrer" className="hover:text-foreground">
                Facebook
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold uppercase tracking-wide">Regular hours</h2>
          <dl className="mt-5 space-y-2 text-sm">
            {regularHours.map((row) => (
              <div key={row.days} className="flex justify-between gap-4 border-b pb-2">
                <dt className="text-muted-foreground">{row.days}</dt>
                <dd className="font-medium">{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-xl font-semibold uppercase tracking-wide">Pages</h2>
          <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t px-4 py-5 text-center text-xs text-muted-foreground">
        {club.name} · {club.addressLines[0]}, {club.addressLines[1]}
      </div>
    </footer>
  );
}
