import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/contact/contact-form";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";
import { CONTACT } from "@/lib/contact-details";

export const metadata = {
  title: "Contact",
  description: "Get help with buying, selling, payments or your account.",
};

const DETAILS = [
  { icon: Mail, label: "Email", text: CONTACT.email, href: `mailto:${CONTACT.email}` },
  {
    icon: Phone,
    label: "Phone",
    text: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`,
  },
  { icon: MapPin, label: "Address", text: CONTACT.address },
];

const QUESTIONS = [
  {
    question: "How long does seller approval take?",
    answer:
      "An admin reviews each application by hand. You will get a notification in your account as soon as there is a decision.",
  },
  {
    question: "Why can't I see my new listing?",
    answer:
      "New and edited listings are reviewed first. You can follow the status under My Listings in your seller dashboard.",
  },
  {
    question: "How do I ask for a refund?",
    answer:
      "Open the order in your dashboard and send a refund request. An admin will review it.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="How can we help?"
        description="Questions about an order, a listing or your account? Get in touch."
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-10">
          <ul className="space-y-6">
            {DETAILS.map(({ icon: Icon, label, text, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface-tertiary text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold hover:text-accent hover:underline">
                      {text}
                    </a>
                  ) : (
                    <p className="font-semibold">{text}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <section>
            <h2 className="text-2xl font-bold">Common questions</h2>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {QUESTIONS.map(({ question, answer }) => (
                <details key={question} className="group py-4">
                  <summary className="cursor-pointer font-semibold hover:text-accent">
                    {question}
                  </summary>
                  <p className="mt-2 text-muted">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <ContactForm />
      </Container>
    </>
  );
}
