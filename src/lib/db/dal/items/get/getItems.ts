import { DbCollections } from "@/lib/enum/DbCollections";
import {
  ItemDbModel,
  ItemModel,
} from "../../../../../../types/db/item.db-model";
import { getCollection } from "@/lib/mongo/getDatabase";

export const getItems = async (): Promise<ItemModel[]> => {
  const collection = await getCollection<ItemDbModel>(DbCollections.ITEMS);

  const result = await collection
    .find({ expiration_date: undefined })
    .toArray();

  const items = result.map((item) => ({
    ...item,
    _id: item._id.toString(),
    category: item.category.toString(),
  }));

  return items;
};

export const getGroceryItems = async (): Promise<ItemModel[]> => {
  const collection = await getCollection<ItemDbModel>(DbCollections.ITEMS);

  const result = await collection
    .find({ expiration_date: { $exists: true, $ne: null } })
    .toArray();

  const groceryItems = result.map((item) => ({
    ...item,
    _id: item._id.toString(),
    category: item.category.toString(),
  }));

  return groceryItems;
};
