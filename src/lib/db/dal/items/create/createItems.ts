import { DbCollections } from "@/lib/enum/DbCollections";
import { ItemDbModel } from "../../../../../../types/db/item.db-model";
import { getCollection } from "@/lib/mongo/getDatabase";
import { revalidatePath } from "next/cache";

/* Sean Lester Benavides
Created DAL for POST item */

export const createItems = async (
  itemDocument: ItemDbModel,
): Promise<
  { success: true; locationId: string } | { success: false; error: string }
> => {
  try {
    const collection = await getCollection<ItemDbModel>(DbCollections.ITEMS);

    const result = await collection.insertOne(itemDocument);
    
    revalidatePath("/");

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
