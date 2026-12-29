import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";

export default function SellCta() {
  return (
    <Container className="pt-16">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-amber p-8 text-brand-dark sm:p-12 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold">Got something you no longer use?</h2>
          <p className="mt-3 text-lg">
            Turn it into cash. Apply once, get verified, and list as many items as you
            like.
          </p>
        </div>
        <ButtonLink href="/become-seller" size="lg">
          Start Selling
        </ButtonLink>
      </div>
    </Container>
  );
}
