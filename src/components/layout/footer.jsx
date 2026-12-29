import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/container";
import Logo from "@/components/ui/logo";
import { CONTACT } from "@/lib/contact-details";
import NewsletterForm from "./newsletter-form";
import SocialLinks from "./social-links";

const LINK_GROUPS = [
  {
    title: "Marketplace",
    links: [
      { href: "/", label: "Home" },
      { href: "/listings", label: "Browse Listings" },
      { href: "/categories", label: "Categories" },
      { href: "/become-seller", label: "Become a Seller" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

const CONTACTS = [
  { icon: Mail, text: CONTACT.email },
  { icon: Phone, text: CONTACT.phone },
  { icon: MapPin, text: CONTACT.address },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-brand-dark text-white">
      <Container className="flex flex-col justify-between gap-6 border-b border-white/15 py-10 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-xl font-semibold">New finds, once a week</h2>
          <p className="mt-1 text-white/75">
            Get the best pre-owned deals near you by email.
          </p>
        </div>
        <NewsletterForm />
      </Container>

      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
        <div className="space-y-5">
          <Logo inverted />
          <p className="max-w-xs text-white/75">
            A community marketplace where good things find a second home, from sellers
            you can trust.
          </p>
          <SocialLinks />
        </div>

        {LINK_GROUPS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h3 className="font-semibold text-brand-amber">{title}</h3>
            <ul className="mt-4 space-y-3">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-white/80 hover:text-white hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className="font-semibold text-brand-amber">Contact</h3>
          <ul className="mt-4 space-y-3 text-white/80">
            {CONTACTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="border-t border-white/15 py-5 text-sm text-white/70">
        © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
      </Container>
    </footer>
  );
}
