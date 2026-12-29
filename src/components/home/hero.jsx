import { BadgeCheck, ShieldCheck } from "lucide-react";
import Image from "next/image";
import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";

const photo = (id, size) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&${size}`;

function Tag({ icon: Icon, children, className }) {
  return (
    <span
      className={`absolute z-10 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-accent shadow-lg ${className}`}
    >
      <Icon className="size-4 text-brand-amber" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="overflow-hidden bg-brand-dark text-white">
      <Container className="grid items-center gap-8 py-8 sm:gap-12 sm:py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          <h1 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Your old favourite is someone&apos;s{" "}
            <span className="text-brand-amber">next great find.</span>
          </h1>
          <p className="mt-4 max-w-xl sm:mt-6 sm:text-lg text-white/80">
            Buy and sell pre-owned phones, furniture, books and more with verified
            sellers near you. Every listing is checked and every payment is secure.
          </p>
          <div className="mt-6 flex gap-3 max-sm:*:flex-1 max-sm:*:px-3 sm:mt-8">
            <ButtonLink
              href="/become-seller"
              size="lg"
              className="bg-brand-amber text-brand-dark hover:bg-brand-amber/90"
            >
              Start Selling
            </ButtonLink>
            <ButtonLink
              href="/listings"
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10"
            >
              Explore Listings
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <Tag icon={BadgeCheck} className="-left-2 top-8 -rotate-3 sm:-left-6">
            Verified sellers
          </Tag>
          <Tag icon={ShieldCheck} className="-right-1 bottom-10 rotate-2 sm:-right-4">
            Secure payments
          </Tag>
          <div className="grid grid-cols-5 grid-rows-2 gap-3">
            <div className="relative col-span-3 row-span-2 aspect-square sm:aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src={photo("1586023492125-27b2c045efd7", "w=900&h=1200")}
                alt="Yellow armchair beside a floor lamp in a bright room"
                fill
                priority
                sizes="(max-width: 1024px) 60vw, 320px"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 overflow-hidden rounded-2xl">
              <Image
                src={photo("1485965120184-e220f721d03e", "w=700&h=700")}
                alt="City bicycle leaning against a dark wall"
                fill
                sizes="(max-width: 1024px) 40vw, 210px"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 overflow-hidden rounded-2xl">
              <Image
                src={photo("1505740420928-5e560c06d30e", "w=700&h=700")}
                alt="Black headphones on a yellow background"
                fill
                sizes="(max-width: 1024px) 40vw, 210px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
