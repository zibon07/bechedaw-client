import ButtonLink from "@/components/ui/button-link";
import StatusPage from "@/components/ui/status-page";

// Shown inside the site layout, for example for a sold or removed listing.
export default function SiteNotFound() {
  return (
    <StatusPage
      code="404"
      title="This item is no longer here"
      description="It may have been sold or removed. There is plenty more to discover."
    >
      <ButtonLink href="/listings">Browse listings</ButtonLink>
      <ButtonLink href="/" variant="outline">
        Back to homepage
      </ButtonLink>
    </StatusPage>
  );
}
