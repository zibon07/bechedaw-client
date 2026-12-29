import { Skeleton } from "@heroui/react";
import { ListingGridSkeleton } from "@/components/listings/listing-grid";
import Container from "@/components/ui/container";

export default function ListingsLoading() {
  return (
    <Container className="py-6 sm:py-10">
      <Skeleton className="h-10 w-64 rounded-lg" />
      <Skeleton className="mb-8 mt-3 h-5 w-72 rounded" />
      <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr]">
        <Skeleton className="hidden h-[34rem] rounded-2xl lg:block" />
        <ListingGridSkeleton count={12} className="" />
      </div>
    </Container>
  );
}
