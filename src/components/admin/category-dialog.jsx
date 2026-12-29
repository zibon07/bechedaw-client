"use client";

import { useState } from "react";
import ActionDialog from "@/components/dashboard/action-dialog";
import ImagesInput from "@/components/forms/images-input";
import TextInput from "@/components/forms/text-input";
import { api } from "@/lib/api-client";

// Creates a category, or edits one when "category" is given.
export default function CategoryDialog({ category, onSaved, buttonProps }) {
  const [images, setImages] = useState(category?.image ? [category.image] : []);

  async function save({ name, description, isActive }) {
    if (!images.length) throw new Error("Please add an image");
    const { message } = await api(category ? `/categories/${category._id}` : "/categories", {
      method: category ? "PATCH" : "POST",
      body: {
        name: name.trim(),
        description: description.trim(),
        image: images[0],
        isActive: isActive === "on",
      },
    });
    if (!category) setImages([]);
    await onSaved();
    return message;
  }

  return (
    <ActionDialog
      label={category ? "Edit" : "New category"}
      title={category ? `Edit ${category.name}` : "New category"}
      confirmLabel="Save"
      buttonProps={buttonProps}
      onConfirm={save}
    >
      <TextInput
        name="name"
        label="Name"
        defaultValue={category?.name ?? ""}
        isRequired
        minLength={2}
        maxLength={40}
      />
      <TextInput
        name="description"
        label="Description"
        defaultValue={category?.description ?? ""}
        isRequired
        minLength={5}
        maxLength={200}
      />
      <ImagesInput
        label="Image"
        description="Shown on the category pages."
        max={1}
        value={images}
        onChange={setImages}
      />
      <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={category?.isActive ?? true}
          className="size-4 accent-accent"
        />
        Visible to buyers and sellers
      </label>
    </ActionDialog>
  );
}
