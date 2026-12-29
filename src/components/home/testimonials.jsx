import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import StarRating from "@/components/ui/star-rating";
import UserAvatar from "@/components/ui/user-avatar";
import { fetchPublic } from "@/lib/api-server";

// Real reviews of delivered orders. Until there are any, nothing is shown.
export default async function Testimonials() {
  const reviews = (await fetchPublic("/reviews/featured?limit=3"))?.data ?? [];
  if (!reviews.length) return null;

  return (
    <Container className="py-10 sm:py-16">
      <SectionHeading
        title="What buyers say"
        description="Reviews from people who received their item."
      />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map(({ _id, reviewer, rating, comment, listing }) => (
          <li key={_id} className="flex flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <StarRating rating={rating} />
            <blockquote className="mt-4 flex-1 break-words">{comment}</blockquote>
            <div className="mt-6 flex items-center gap-3">
              <UserAvatar
                user={{ name: reviewer.name ?? "Former member", image: reviewer.profileImage }}
              />
              <div className="min-w-0 text-sm">
                <p className="font-semibold">{reviewer.name ?? "Former member"}</p>
                {listing.title && <p className="truncate text-muted">Bought: {listing.title}</p>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}
