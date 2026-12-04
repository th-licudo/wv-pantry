import { DbCollections } from "@/lib/enum/DbCollections";
import {
  ItemDbModel,
  ItemDomainModel,
  ItemModel,
} from "../../../../../../types/db/item.db-model";
import { getCollection } from "@/lib/mongo/getDatabase";

// Tom Licudo - Created both the GET server action functionality of the items in MongoDB.

export const getItems = async (): Promise<ItemModel[]> => {
  const collection = await getCollection<ItemDbModel>(DbCollections.ITEMS);

  /* Sean Lester Benavides 
  Created aggregation pipeline for getting category name */

  const pipeline = [
    { $match: { expiration_date: undefined } },
    {
      $lookup: {
        from: DbCollections.CATEGORIES,
        localField: "category",
        foreignField: "_id",
        pipeline: [
          {
            $project: {
              name: 1,
            },
          },
        ],
        as: "category_object",
      },
    },
    {
      $addFields: {
        category_name: "$category_object.name",
      },
    },
    { $project: { category_object: 0 } },
  ];
  const result = await collection
    .aggregate<ItemDomainModel>(pipeline)
    .toArray();

  /* */

  const items = result.map((item) => ({
    ...item,
    _id: item._id.toString(),
    category: item.category.toString(),
  }));

  return items;
};

// Tom Licudo - Helped Sean apply the aggregation in the getGrocerItems.

export const getGroceryItems = async (): Promise<ItemModel[]> => {
  const collection = await getCollection<ItemDbModel>(DbCollections.ITEMS);

  const pipeline = [
    { $match: { expiration_date: { $exists: true, $ne: null } } },
    {
      $lookup: {
        from: DbCollections.CATEGORIES,
        localField: "category",
        foreignField: "_id",
        pipeline: [
          {
            $project: {
              name: 1,
            },
          },
        ],
        as: "category_object",
      },
    },
    {
      $addFields: {
        category_name: "$category_object.name",
      },
    },
    { $project: { category_object: 0 } },
  ];
  const result = await collection
    .aggregate<ItemDomainModel>(pipeline)
    .toArray();

  const groceryItems = result.map((item) => ({
    ...item,
    _id: item._id.toString(),
    category: item.category.toString(),
  }));

  return groceryItems;
};
