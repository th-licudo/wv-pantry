import { ObjectId } from "mongodb";

/* 
  Sean Lester Benavides 
  Created Item DB Model 
*/

export interface ItemDbModel {
  _id: ObjectId;
  name: string;
  quantity: number;
  threshold: number;
  category: ObjectId | string;
  expiration_date?: Date | null;
  created_by: ObjectId | null;
  modified_by: ObjectId | null;
  created_at: Date;
  updated_at: Date;
}

// Tom Licudo - Created a type for frontend data (none ObjectId _id) to avoid ObjectId errors in the client

export interface ItemModel {
  _id: string;
  name: string;
  quantity: number;
  category: string;
  threshold: number;
  expiration_date?: Date | null;
  created_by: ObjectId | null;
  modified_by: ObjectId | null;
  created_at: Date;
  updated_at: Date;
  category_name?: string[];
}

export interface ItemDomainModel {
  _id: string;
  name: string;
  quantity: number;
  category: string;
  threshold: number;
  expiration_date?: Date | null;
  created_by: ObjectId | null;
  modified_by: ObjectId | null;
  created_at: Date;
  updated_at: Date;
}
