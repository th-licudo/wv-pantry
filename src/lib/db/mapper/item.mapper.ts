import {
  EditItemFormValues,
  ItemFormValues,
} from "@/features/inventory/schema/ItemSchema";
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
      threshold: formData.threshold,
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

// Tom Licudo - Created the item mapper for automatic mapping of fields from the from when editing the items

export const editItemMapper = {
  toDocument(formData: EditItemFormValues): ItemDbModel {
    return {
      _id: new ObjectId(formData._id),
      name: formData.name,
      category: new ObjectId(formData.category),
      quantity: formData.quantity,
      threshold: formData.threshold || 0,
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
