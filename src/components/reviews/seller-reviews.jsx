import StarRating from "@/components/ui/star-rating";
import UserAvatar from "@/components/ui/user-avatar";
import { formatDate } from "@/lib/format";

export default function SellerReviews({ result }) {
  if (!result) return null;
  const { data: reviews, meta } = result;

  return (
    <section id="reviews" className="mt-12 max-w-3xl scroll-mt-24">
      <h2 className="text-2xl font-bold">Seller reviews</h2>
      {reviews.length ? (
        <>
          <p className="mt-3 flex flex-wrap items-center gap-2">
            <StarRating rating={meta.rating.average} className="size-5" />
            <span className="font-semibold">{meta.rating.average} out of 5</span>
            <span className="text-muted">
              from {meta.rating.count} {meta.rating.count === 1 ? "review" : "reviews"}
            </span>
          </p>
          <ul className="mt-5 divide-y divide-separator">
            {reviews.map(({ _id, reviewer, rating, comment, createdAt, listing }) => (
              <li key={_id} className="flex gap-4 py-5">
                <UserAvatar
                  user={{ name: reviewer.name ?? "Former member", image: reviewer.profileImage }}
                />
                <div className="min-w-0">
                  <p className="font-semibold">{reviewer.name ?? "Former member"}</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                    <StarRating rating={rating} className="size-3.5" />
                    {formatDate(createdAt)}
                    {listing.title && <span>Bought: {listing.title}</span>}
                  </div>
                  <p className="mt-2 break-words">{comment}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-3 text-muted">This seller has no reviews yet.</p>
      )}
    </section>
  );
}
