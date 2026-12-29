import DashboardHeading from "@/components/dashboard/dashboard-heading";
import MyReviews from "@/components/reviews/my-reviews";

export const metadata = { title: "My Reviews" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="My Reviews" description="What you wrote about items you bought." />
      <MyReviews />
    </>
  );
}
