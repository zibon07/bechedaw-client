import { Bricolage_Grotesque, Figtree, Hind_Siliguri } from "next/font/google";
import { Toast } from "@heroui/react";
import "./globals.css";

const heading = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
});

// Only used for characters the other fonts lack, such as ৳ and Bangla text.
const bengali = Hind_Siliguri({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});

export const metadata = {
  title: {
    default: "Bechedaw.com | Buy and sell pre-owned goods",
    template: "%s | Bechedaw.com",
  },
  description:
    "Buy and sell pre-owned goods in your community, with verified sellers, moderated listings and secure payments.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${body.variable} ${bengali.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <Toast.Provider placement="bottom" />
        {children}
      </body>
    </html>
  );
}
