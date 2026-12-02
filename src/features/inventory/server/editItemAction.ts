"use server";

import {
  EditItemFormValues,
  EditItemSchema,

} from "@/features/inventory/schema/ItemSchema";
import { editItem } from "@/lib/db/dal/items/patch/editItem";
import { editItemMapper } from "@/lib/db/mapper/item.mapper";

// Tom Licudo - Created the edit functionality of the items

export const editItemAction = async (formData: EditItemFormValues) => {
  try {
    const parsed = EditItemSchema.safeParse(formData);
    if (!parsed.success) {
      return { success: false, error: "Failed to parse data" };
    }

    const validatedData = parsed.data;

    const itemDocumentData = editItemMapper.toDocument(validatedData);

    const result = await editItem(itemDocumentData);

    if (!result.success) {
      return {
        success: false,
        error: result.error,
      };
    }
    return { success: true, message: "Edited Item" };
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to edit item",
    };
  }
};
