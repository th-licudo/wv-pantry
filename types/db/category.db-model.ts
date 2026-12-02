import { ObjectId } from "mongodb";

/* 
  Sean Lester Benavides 
  Created Category DB Model 
*/

export interface CategoryDbModel {
  _id: ObjectId;
  name: string;
  threshold: number;
  created_by: ObjectId;
  modified_by: ObjectId;
  created_at: Date;
  updated_at: Date;
}
