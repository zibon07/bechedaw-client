import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";

export const metadata = {
  title: "Terms",
  description: "The rules for buying and selling on Bechedaw.com.",
};

const SECTIONS = [
  {
    title: "Your account",
    text: "Give accurate details and keep your password private. One person should use each account. We may ban accounts that break these terms.",
  },
  {
    title: "Selling",
    text: "Sellers must be approved by an admin. Only list items you own and can legally sell. Describe the condition honestly and use photos of the actual item.",
  },
  {
    title: "Listing review",
    text: "Listings are reviewed before they appear and again after each edit. We may reject or remove listings that are misleading, unsafe or illegal.",
  },
  {
    title: "Buying and payment",
    text: "Payments are handled by Stripe. An order is confirmed only after the payment has been verified. Prices are shown in Bangladeshi taka.",
  },
  {
    title: "Delivery and refunds",
    text: "Sellers should ship promptly after an order is confirmed. If something goes wrong, request a refund from the order page and an admin will review it.",
  },
  {
    title: "Reviews",
    text: "You can review an order once, after it has been delivered. Reviews must be honest and respectful. Abusive or fake reviews are removed.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms of use"
        description="Plain rules that keep the marketplace fair for everyone."
      />
      <Container className="py-16">
        <ol className="max-w-3xl space-y-10">
          {SECTIONS.map(({ title, text }, index) => (
            <li key={title}>
              <h2 className="text-xl font-semibold">
                {index + 1}. {title}
              </h2>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
