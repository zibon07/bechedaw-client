"use client";

import { Chip } from "@heroui/react";
import { Shapes } from "lucide-react";
import ActionDialog from "@/components/dashboard/action-dialog";
import DashboardHeading from "@/components/dashboard/dashboard-heading";
import DataTable from "@/components/dashboard/data-table";
import ItemCell from "@/components/orders/item-cell";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api-client";
import CategoryDialog from "./category-dialog";

export default function CategoriesTable() {
  const list = useApi("/categories/all");

  async function remove(id) {
    const { message } = await api(`/categories/${id}`, { method: "DELETE" });
    await list.refresh();
    return message;
  }

  const columns = [
    {
      label: "Category",
      render: ({ name, image, description }) => (
        <ItemCell title={name} image={image} detail={description} />
      ),
    },
    { label: "Active listings", render: ({ listingCount }) => listingCount },
    {
      label: "Status",
      render: ({ isActive }) => (
        <Chip color={isActive ? "success" : "default"} variant="soft" size="sm">
          {isActive ? "Visible" : "Hidden"}
        </Chip>
      ),
    },
    {
      label: "Actions",
      render: (category) => (
        <div className="flex gap-2">
          <CategoryDialog
            category={category}
            onSaved={list.refresh}
            buttonProps={{ "aria-label": `Edit ${category.name}` }}
          />
          <ActionDialog
            label="Delete"
            title={`Delete ${category.name}?`}
            description="Only a category without listings can be deleted. You can hide it instead."
            status="danger"
            buttonProps={{ "aria-label": `Delete ${category.name}` }}
            onConfirm={() => remove(category._id)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <DashboardHeading title="Categories" description="How items are grouped on the marketplace.">
        <CategoryDialog onSaved={list.refresh} buttonProps={{ variant: "primary", size: "md" }} />
      </DashboardHeading>
      <DataTable
        label="categories"
        list={list}
        columns={columns}
        empty={{ icon: Shapes, title: "No categories yet" }}
      />
    </>
  );
}
