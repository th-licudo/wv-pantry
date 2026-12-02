import { deleteItemAction } from "@/features/inventory/server/deleleItemAction";
import toast from 'react-hot-toast'

export const handleDelete = async (id: string) => {
  try {
    const data = await deleteItemAction(id);

    if (!data.success) {
      toast.error("Error occur");
      return;
    }

    toast.success("Deleted Successfully");
    console.log("Item deleted");
  } catch (error) {
    toast.error("Failed to delete item");
    console.error(error);
  }
};