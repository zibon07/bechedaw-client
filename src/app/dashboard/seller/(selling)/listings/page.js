import { Plus } from "lucide-react";
import DashboardHeading from "@/components/dashboard/dashboard-heading";
import MyListingsTable from "@/components/listings/my-listings-table";
import ButtonLink from "@/components/ui/button-link";

export const metadata = { title: "My Listings" };

export default function MyListingsPage() {
  return (
    <>
      <DashboardHeading title="My Listings" description="Everything you have put up for sale.">
        <ButtonLink href="/dashboard/seller/listings/create">
          <Plus className="size-4" aria-hidden="true" />
          New listing
        </ButtonLink>
      </DashboardHeading>
      <MyListingsTable />
    </>
  );
}
