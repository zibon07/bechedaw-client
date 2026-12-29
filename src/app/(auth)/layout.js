import { BadgeCheck, CreditCard, MessageSquareQuote } from "lucide-react";
import Logo from "@/components/ui/logo";

const POINTS = [
  { icon: BadgeCheck, text: "Sellers are verified before they can list" },
  { icon: CreditCard, text: "Secure online payment for every order" },
  { icon: MessageSquareQuote, text: "Honest reviews from real buyers" },
];

export default function AuthLayout({ children }) {
  return (
    <main className="grid flex-1 lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-brand-dark p-12 text-white lg:flex">
        <Logo inverted />
        <div className="max-w-md">
          <p className="font-display text-4xl font-bold leading-tight">
            Good things deserve a second home.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-white/85">
                <Icon className="size-5 shrink-0 text-brand-amber" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-white/60">Buy and sell pre-owned goods in Bangladesh</p>
      </aside>
      <div className="flex flex-col px-4 py-8 sm:px-8">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="mx-auto my-auto w-full max-w-md py-8">{children}</div>
      </div>
    </main>
  );
}
