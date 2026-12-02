"use server";

import {
  ItemFormValues,
  ItemSchema,
} from "@/features/inventory/schema/ItemSchema";
import { createItems } from "@/lib/db/dal/items/create/createItems";
import { itemMapper } from "@/lib/db/mapper/item.mapper";

/* Sean Lester Benavides 
Created Add Item Server Action */

export const addItemAction = async (formData: ItemFormValues) => {
  try {
    // -----------------------
    // 1. Validate form data
    // -----------------------

    console.log(formData.expiration_date);
    const parsed = ItemSchema.safeParse(formData);
    if (!parsed.success) {
      return { success: false, error: "Failed to parse data" };
    }
    const validatedData = parsed.data;

    const itemDocumentData = itemMapper.toDocument(validatedData);

    const result = await createItems(itemDocumentData);

    if (!result.success) {
      console.log(" result error");
      return {
        success: false,
        error: result.error,
      };
    }
    console.log("goods");
    return { success: true, message: "Added Item" };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create item",
    };
  }
};
