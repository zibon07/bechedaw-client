import UsersTable from "@/components/admin/users-table";
import DashboardHeading from "@/components/dashboard/dashboard-heading";

export const metadata = { title: "Users" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Users" description="Search accounts, ban members or make a buyer a seller." />
      <UsersTable />
    </>
  );
}
