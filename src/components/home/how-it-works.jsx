import { CreditCard, PackageCheck, Tag, UserPlus } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import SectionHeading from "@/components/ui/section-heading";

const STEPS = [
  {
    icon: UserPlus,
    title: "Create your account",
    text: "Join as a buyer and start right away, or apply to become a seller.",
  },
  {
    icon: Tag,
    title: "List or browse",
    text: "Post what you no longer need, or search listings by price and place.",
  },
  {
    icon: CreditCard,
    title: "Pay securely",
    text: "Check out online. Every payment is confirmed before the seller ships.",
  },
  {
    icon: PackageCheck,
    title: "Receive and review",
    text: "Get your product, mark it delivered and share an honest review.",
  },
];

export default function HowItWorks() {
  return (
    <Container className="py-10 sm:py-16">
      <SectionHeading
        title="How Bechedaw.com works"
        description="From sign-up to delivery in four steps."
      />
      <ol className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {STEPS.map(({ icon: Icon, title, text }, index) => (
          <li key={title}>
            <Reveal
              delay={index * 0.08}
              className="h-full rounded-2xl border border-border bg-surface p-4 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-10 sm:size-12 place-items-center rounded-xl bg-accent text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold text-surface-tertiary">
                  {index + 1}
                </span>
              </div>
              <h3 className="mt-4 sm:mt-5 sm:text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted sm:text-base">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Container>
  );
}
