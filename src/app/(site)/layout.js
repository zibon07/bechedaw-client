import AssistantWidget from "@/components/assistant/assistant-widget";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <AssistantWidget />
    </>
  );
}
