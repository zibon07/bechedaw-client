import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import ButtonLink from "@/components/ui/button-link";
import StatusPage from "@/components/ui/status-page";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <StatusPage
          code="404"
          title="This page has found a new home"
          description="The link may be old, or the item may have been sold or removed."
        >
          <ButtonLink href="/">Back to homepage</ButtonLink>
          <ButtonLink href="/listings" variant="outline">
            Browse listings
          </ButtonLink>
        </StatusPage>
      </main>
      <Footer />
    </>
  );
}
