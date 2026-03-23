import Link from "next/link";
import { SITE, CONTACT_SECTION } from "@/content/copy";

const FOOTER_LINKS = [
  { href: "/properties", label: "Properties" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="font-semibold text-foreground">{SITE.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{SITE.tagline}</p>
            <div className="mt-3 space-y-0.5 text-xs text-muted-foreground">
              <p className="font-medium text-foreground">{SITE.agentName}</p>
              <p>{SITE.brokerageName}</p>
              <p>Real Estate Broker | LICENSE#: {SITE.licenseNumber}</p>
              <p>DHSUD COR No: {SITE.dhsudCorNo}</p>
              <p className="mt-2">{SITE.brokerageAddress}</p>
              <p className="mt-1">Authorized broker for Cebu Landmasters properties.</p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Pages
            </p>
            <ul className="mt-3 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {CONTACT_SECTION.headline}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={SITE.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {CONTACT_SECTION.messengerCta}
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved. This site is operated
            by {SITE.agentName}, authorized Cebu Landmasters broker (LICENSE#: {SITE.licenseNumber}{" "}
            | DHSUD COR No: {SITE.dhsudCorNo}). All prices, payment estimates, and property availability are
            subject to change without notice. Payment figures are illustrative only; actual terms
            depend on lender approval, appraisal, and buyer qualifications.
          </p>
        </div>
      </div>
    </footer>
  );
}
