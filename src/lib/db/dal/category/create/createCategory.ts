import { DbCollections } from "@/lib/enum/DbCollections";
import { getCollection } from "@/lib/mongo/getDatabase";
import { CategoryDbModel } from "../../../../../../types/db/category.db-model";

/* Sean Lester Benavides
Created DAL for POST category */

export const createCategory = async (
  categoryDocument: CategoryDbModel,
): Promise<
  { success: true; locationId: string } | { success: false; error: string }
> => {
  try {
    const collection = await getCollection<CategoryDbModel>(
      DbCollections.CATEGORIES,
    );

    const result = await collection.insertOne(categoryDocument);

    return {
      success: true,
      locationId: result.insertedId.toString(),
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
};
