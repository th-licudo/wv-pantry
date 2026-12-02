import { DbCollections } from "@/lib/enum/DbCollections";
import { ItemDbModel } from "../../../../../../types/db/item.db-model";
import { getCollection } from "@/lib/mongo/getDatabase";

export const deleteItems = async (id: string) => {
  try {
    const collection =  await getCollection<ItemDbModel>(DbCollections.ITEMS)
    const result = await collection.deleteOne({
      id:id
    })
   
    if (result.deletedCount === 0) {
      return {
        success: false,
        error: "Item not found",
      };
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete item",
    };
  }
};