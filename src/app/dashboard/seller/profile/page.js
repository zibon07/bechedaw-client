import DashboardHeading from "@/components/dashboard/dashboard-heading";
import ProfileForm from "@/components/dashboard/profile-form";

export const metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <>
      <DashboardHeading title="Profile" description="Keep your contact details up to date." />
      <ProfileForm />
    </>
  );
}
