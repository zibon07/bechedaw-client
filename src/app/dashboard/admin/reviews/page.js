import ReviewsTable from "@/components/admin/reviews-table";
import DashboardHeading from "@/components/dashboard/dashboard-heading";

export const metadata = { title: "Reviews" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Reviews" description="Remove reviews that break the rules." />
      <ReviewsTable />
    </>
  );
}
