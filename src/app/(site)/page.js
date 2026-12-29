import { Suspense } from "react";
import CategoryGrid, { CategoryGridSkeleton } from "@/components/categories/category-grid";
import FeaturedListings from "@/components/home/featured-listings";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/how-it-works";
import SellCta from "@/components/home/sell-cta";
import Testimonials from "@/components/home/testimonials";
import WhyChooseUs from "@/components/home/why-choose-us";
import { ListingGridSkeleton } from "@/components/listings/listing-grid";
import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Container className="pt-10 sm:pt-16">
        <SectionHeading
          title="Featured listings"
          description="Hand-picked items from verified sellers."
          action={
            <ButtonLink href="/listings" variant="outline">
              See all listings
            </ButtonLink>
          }
        />
        <Suspense fallback={<ListingGridSkeleton />}>
          <FeaturedListings />
        </Suspense>
      </Container>
      <HowItWorks />
      <Container className="pb-10 sm:pb-16">
        <SectionHeading
          title="Popular categories"
          description="Pick a category to see what is available now."
        />
        <Suspense fallback={<CategoryGridSkeleton />}>
          <CategoryGrid limit={6} />
        </Suspense>
      </Container>
      <WhyChooseUs />
      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>
      <SellCta />
    </>
  );
}
