"use server";

import {
  CategoryFormValues,
  CategorySchema,
} from "@/features/inventory/schema/CategorySchema";
import { createCategory } from "@/lib/db/dal/category/create/createCategory";
import { categoryMapper } from "@/lib/db/mapper/category.mapper";

/* Sean Lester Benavides 
Created Add Item Server Action */

export const addCategoryAction = async (formData: CategoryFormValues) => {
  try {
    const parsed = CategorySchema.safeParse(formData);
    if (!parsed.success) {
      return { success: false, error: "Failed to parse data" };
    }
    const validatedData = parsed.data;

    const categoryDocumentData = categoryMapper.toDocument(validatedData);

    const result = await createCategory(categoryDocumentData);

    if (!result.success) {
      return {
        success: false,
        error: result.error,
      };
    }
    return { success: true, message: "Added Item" };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create item",
    };
  }
};
