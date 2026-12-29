import { Search } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";
import EmptyState from "@/components/ui/empty-state";
import Logo from "@/components/ui/logo";
import SectionHeading from "@/components/ui/section-heading";

export default function HomePage() {
  return (
    <Container className="py-10">
      <Logo />
      <div className="mt-10">
        <SectionHeading
          title="Featured listings"
          description="Pre-owned goods from verified sellers."
        />
        <EmptyState
          icon={Search}
          title="No listings yet"
          description="Approved listings will appear here."
          action={<ButtonLink href="/">Explore Listings</ButtonLink>}
        />
      </div>
    </Container>
  );
}
