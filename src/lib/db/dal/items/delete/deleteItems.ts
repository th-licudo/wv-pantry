import { DbCollections } from "@/lib/enum/DbCollections";
import { ItemDbModel } from "../../../../../../types/db/item.db-model";
import { getCollection } from "@/lib/mongo/getDatabase";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

//Jeorgie Delete Functionality
export const deleteItems = async (id: string) => {
  try {
    const collection =  await getCollection<ItemDbModel>(DbCollections.ITEMS)
    const result = await collection.deleteOne({
      _id:new ObjectId(id)
    })

    revalidatePath("/");
   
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