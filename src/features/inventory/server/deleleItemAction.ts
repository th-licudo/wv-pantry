import { deleteItems } from "@/lib/db/dal/items/delete/deleteItems";

export const deleteItemAction = async (id: string) => {
  try {
    if (!id) {
      return { success: false, error: "Item ID is required" };
    }

    const result = await deleteItems(id);

    if (!result.success) {
      return {
        success: false,
        error: result.error,
      };
    }

    return { success: true, message: "Deleted Item" };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete item",
    };
  }
};

