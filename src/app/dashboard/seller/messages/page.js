import DashboardHeading from "@/components/dashboard/dashboard-heading";
import MessagesView from "@/components/messages/messages-view";

export const metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <>
      <DashboardHeading title="Messages" description="Your chats with buyers and sellers." />
      <MessagesView basePath="/dashboard/seller/messages" />
    </>
  );
}
