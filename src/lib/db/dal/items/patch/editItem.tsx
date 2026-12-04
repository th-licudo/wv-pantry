import { DbCollections } from "@/lib/enum/DbCollections";
import { ItemDbModel } from "../../../../../../types/db/item.db-model";
import { getCollection } from "@/lib/mongo/getDatabase";
import { revalidatePath } from "next/cache";

// Tom Licudo - Created the PATCH server action for editing items.

export const editItem = async (
  itemDocument: ItemDbModel,
): Promise<
  { success: true; itemId: string } | { success: false; error: string }
> => {
  try {
    const collection = await getCollection<ItemDbModel>(DbCollections.ITEMS);

    await collection.updateOne(
      { _id: itemDocument._id },
      { $set: itemDocument },
    );
    revalidatePath("/");

    return {
      success: true,
      itemId: itemDocument._id.toString(),
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
};
