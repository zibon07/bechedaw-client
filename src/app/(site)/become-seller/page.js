import { BadgeCheck, Banknote, Camera, FileText, Tag, Users } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";
import SectionHeading from "@/components/ui/section-heading";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "Become a seller",
  description: "Sell pre-owned goods to buyers across Bangladesh on Bechedaw.com.",
};

const BENEFITS = [
  { icon: Users, title: "Buyers who are looking", text: "People come here to buy used goods, so your item is not lost in a feed." },
  { icon: Banknote, title: "Paid before you ship", text: "An order only reaches you after the buyer's card payment is confirmed." },
  { icon: BadgeCheck, title: "A name people trust", text: "The verified badge and your reviews show buyers who they deal with." },
];

const STEPS = [
  { icon: FileText, title: "Send your details", text: "Your business name, a short description and an NID or business document." },
  { icon: BadgeCheck, title: "Get approved", text: "An admin reviews your request and you receive a notification." },
  { icon: Camera, title: "List your items", text: "Add photos, a price and the honest condition. Each listing is checked." },
  { icon: Tag, title: "Sell and ship", text: "Follow orders, shipping and earnings from your seller dashboard." },
];

const ACTIONS = {
  user: { href: "/dashboard/user/become-seller", label: "Apply now" },
  seller: { href: "/dashboard/seller", label: "Open seller dashboard" },
  admin: { href: "/dashboard/admin/sellers", label: "Review seller requests" },
};
const VISITOR_ACTION = { href: "/register?type=seller", label: "Create a seller account" };

export default async function BecomeSellerPage() {
  const session = await getSession();
  const action = session ? ACTIONS[session.user.role] : VISITOR_ACTION;

  return (
    <>
      <PageHeader
        title="Turn what you no longer need into income"
        description="Selling on Bechedaw.com is free to start. Tell us who you are, and list your first item once you are approved."
      />
      <Container className="space-y-16 py-14">
        <ButtonLink href={action.href} size="lg">
          {action.label}
        </ButtonLink>
        <section>
          <SectionHeading title="Why sell here" />
          <ul className="grid gap-6 md:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-border bg-surface p-6">
                <Icon className="size-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <SectionHeading title="How it works" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="grid size-12 place-items-center rounded-full bg-accent text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </Container>
    </>
  );
}
