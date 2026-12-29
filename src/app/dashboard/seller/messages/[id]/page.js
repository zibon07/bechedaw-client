import MessagesView from "@/components/messages/messages-view";

export const metadata = { title: "Messages" };

export default async function ConversationPage({ params }) {
  const { id } = await params;
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold max-lg:sr-only">Messages</h1>
      <MessagesView basePath="/dashboard/seller/messages" activeId={id} />
    </>
  );
}
