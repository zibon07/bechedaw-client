import { ShieldX } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";
import EmptyState from "@/components/ui/empty-state";

export const metadata = { title: "Access denied" };

export default function UnauthorizedPage() {
  return (
    <Container className="py-20">
      <EmptyState
        icon={ShieldX}
        title="You can't open this page"
        description="Your account does not have access to it. If you think this is a mistake, please contact us."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Back to homepage</ButtonLink>
            <ButtonLink href="/dashboard" variant="outline">
              My dashboard
            </ButtonLink>
          </div>
        }
      />
    </Container>
  );
}
