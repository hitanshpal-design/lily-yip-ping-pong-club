import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import banner from "@/assets/lyttc-top-banner.png.asset.json";
import { Button } from "@/components/ui/button";
import { club, navItems } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-plate">
        <div className="mx-auto flex max-w-6xl justify-center px-4 py-2">
          <Link to="/" aria-label={`${club.name} home`} className="block w-full max-w-2xl">
            <img
              src={banner.url}
              alt="LYTTC, USA Table Tennis National Center of Excellence, JOOLA"
              width={800}
              height={125}
              fetchPriority="high"
              className="h-auto w-full"
            />
          </Link>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: "bg-accent text-accent-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-10 items-center justify-center rounded-md border text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <Button asChild className="shrink-0 font-semibold">
            <a href={club.bookingUrl} target="_blank" rel="noreferrer">
              Book a table
            </a>
          </Button>
        </div>
        {open ? (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t px-4 py-3 lg:hidden">
            <ul className="mx-auto grid max-w-6xl gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: true }}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-3 text-base font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    activeProps={{ className: "bg-accent text-accent-foreground" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
