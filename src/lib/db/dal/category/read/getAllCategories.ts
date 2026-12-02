import { getCollection } from "@/lib/mongo/getDatabase";
import { CategoryDbModel } from "../../../../../../types/db/category.db-model";
import { DbCollections } from "@/lib/enum/DbCollections";
import { CategoryDomainModel } from "../../../../../../types/domain/category.domain-model";

/* 
  Sean Lester Benavides 
  Created DAL for GET categories
*/

export async function getAllRoles(): Promise<CategoryDomainModel[]> {
  const collection = await getCollection<CategoryDbModel>(
    DbCollections.CATEGORIES,
  );
  const categories = await collection.find({}).toArray();

  return categories.map((c) => ({
    _id: c._id.toString(),
    name: c.name,
    threshold: c.threshold,
    created_by: c.created_by,
    modified_by: c.modified_by,
    created_at: c.created_at,
    updated_at: c.updated_at,
  }));
}
