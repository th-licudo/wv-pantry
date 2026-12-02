import { ObjectId } from "mongodb";
import { CategoryDbModel } from "../../../../types/db/category.db-model";
import { CategoryFormValues } from "@/features/inventory/schema/CategorySchema";

/* Sean Lester Benavides 
Created Category Mapper */

export const categoryMapper = {
  toDocument(formData: CategoryFormValues): CategoryDbModel {
    return {
      _id: new ObjectId(),
      name: formData.name,
      threshold: formData.threshold,
      created_by: null,
      modified_by: null,
      created_at: new Date(),
      updated_at: new Date(),
    };
  },
};
