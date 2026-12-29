import UserDetails from "@/components/admin/user-details";

export const metadata = { title: "User details" };

export default async function UserDetailsPage({ params }) {
  return <UserDetails id={(await params).id} />;
}
