import { Banknote, Search, ShieldAlert, Users } from "lucide-react";
import Image from "next/image";
import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";

export const metadata = {
  title: "About us",
  description: "Why Bechedaw.com exists and how we keep second-hand trading safe.",
};

const PROBLEMS = [
  {
    icon: ShieldAlert,
    problem: "You can't tell who is selling",
    answer: "An admin checks and approves every seller before they can list.",
  },
  {
    icon: Search,
    problem: "Good items are hard to find",
    answer: "Search and filter by category, price, condition and location.",
  },
  {
    icon: Banknote,
    problem: "Cash deals feel risky",
    answer: "Payments go through Stripe and are confirmed before an item ships.",
  },
  {
    icon: Users,
    problem: "Nobody is accountable",
    answer: "Buyers review completed orders, and admins can suspend bad sellers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Second-hand, without second thoughts"
        description="Bechedaw.com is a community marketplace for pre-owned goods in Bangladesh, built to make buying and selling used items simple and safe."
      />
      <Container className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1200&h=900&q=80"
            alt="Racks of pre-owned clothes in a small shop"
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover"
          />
        </div>
        <div className="space-y-4 text-lg leading-relaxed">
          <h2 className="text-3xl font-bold">Why we built it</h2>
          <p>
            Most used goods change hands in social media groups. Posts disappear, prices
            are unclear, and you rarely know who you are dealing with.
          </p>
          <p>
            We wanted one organised place where a student can find an affordable laptop, a
            family can pass on a sofa, and both sides know what to expect.
          </p>
          <p>
            Every item that finds a new owner is also one less thing thrown away.
          </p>
        </div>
      </Container>
      <Container>
        <h2 className="text-3xl font-bold">What we do differently</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {PROBLEMS.map(({ icon: Icon, problem, answer }) => (
            <li key={problem} className="rounded-2xl border border-border bg-surface p-6">
              <Icon className="size-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{problem}</h3>
              <p className="mt-1.5 text-muted">{answer}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href="/listings" size="lg">
            Explore Listings
          </ButtonLink>
          <ButtonLink href="/become-seller" size="lg" variant="outline">
            Start Selling
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
