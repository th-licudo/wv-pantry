"use client";

import { deleteItemAction } from "@/features/inventory/server/deleleItemAction";
import { toast } from "sonner";


//Jeorgie Delete functionality
export const handleDelete = async (id: string) => {
  console.log("Delete clicked:", id);

  try {
    const data = await deleteItemAction(id);

    if (!data.success) {
      toast.error("error occur");
      return;
    }

    toast.success("Item deleted successfully");
  } catch (error) {
    console.error("Delete error:", error);
    toast.error("Failed to delete item");
  }
};
