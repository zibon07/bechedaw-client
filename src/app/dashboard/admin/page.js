import AdminOverview from "@/components/admin/admin-overview";
import DashboardHeading from "@/components/dashboard/dashboard-heading";

export const metadata = { title: "Admin overview" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Admin overview" description="What is happening on the marketplace." />
      <AdminOverview />
    </>
  );
}
