import { Suspense } from "react";
import CategoryGrid, { CategoryGridSkeleton } from "@/components/categories/category-grid";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";

export const metadata = {
  title: "Categories",
  description: "Explore pre-owned goods by category.",
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeader
        title="Find it by category"
        description="Choose a category to see every approved listing in it."
      />
      <Container className="py-12">
        <Suspense fallback={<CategoryGridSkeleton />}>
          <CategoryGrid />
        </Suspense>
      </Container>
    </>
  );
}
