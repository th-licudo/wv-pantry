import { ItemFormValues } from "@/features/inventory/schema/ItemSchema";
import { ItemDbModel } from "../../../../types/db/item.db-model";
import { ObjectId } from "mongodb";

/* Sean Lester Benavides 
Created Item Mapper */

export const itemMapper = {
  toDocument(formData: ItemFormValues): ItemDbModel {
    return {
      _id: new ObjectId(),
      name: formData.name,
      category: new ObjectId(formData.category),
      quantity: formData.quantity,
      expiration_date: formData.expiration_date
        ? formData.expiration_date
        : null,
      created_by: null,
      modified_by: null,
      created_at: new Date(),
      updated_at: new Date(),
    };
  },
};
