import { ObjectId } from "mongodb";

/* 
  Sean Lester Benavides 
  Created Category Domain Model 
*/

export interface CategoryDomainModel {
  _id: string;
  name: string;
  threshold: number;
  created_by: ObjectId | null;
  modified_by: ObjectId | null;
  created_at: Date;
  updated_at: Date;
}
