import { BadgeCheck, Bot, ClipboardCheck, CreditCard, Star } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";

const BENEFITS = [
  {
    icon: BadgeCheck,
    title: "Verified Sellers",
    text: "Our team approves every seller before they can post anything.",
  },
  {
    icon: ClipboardCheck,
    title: "Moderated Listings",
    text: "Each listing is reviewed, so you see real items with clear details.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    text: "Pay online through Stripe. We never see or store your card.",
  },
  {
    icon: Star,
    title: "Community Reviews",
    text: "Only people who bought and received an item can review it.",
  },
  {
    icon: Bot,
    title: "AI Shopping Assistant",
    text: "Describe what you need and get matches from live listings.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-surface-secondary py-10 sm:py-16">
      <Container className="grid gap-6 sm:gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-2xl font-bold sm:text-4xl">Why choose Bechedaw.com?</h2>
          <p className="mt-2 sm:mt-4 sm:text-lg text-muted">
            Buying second-hand should not feel like a gamble. We take out the guesswork
            that comes with social media groups.
          </p>
        </div>
        <ul className="divide-y divide-border">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="py-4 first:pt-0 sm:py-6">
              <Reveal className="flex gap-4 sm:gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-muted">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
