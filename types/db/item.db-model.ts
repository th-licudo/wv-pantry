import { ObjectId } from "mongodb";

/* 
  Sean Lester Benavides 
  Created Item DB Model 
*/

export interface ItemDbModel {
  _id: ObjectId;
  name: string;
  quantity: number;
  category: ObjectId | string;
  expiration_date: Date | null;
  created_by: ObjectId | null;
  modified_by: ObjectId | null;
  created_at: Date;
  updated_at: Date;
}
