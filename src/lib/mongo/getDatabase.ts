import clientPromise from "@/lib/mongodb";
import { type Db, type Document } from "mongodb";

/* Sean Lester Benavides 
 Setup DB connection */

export async function getDatabase(): Promise<Db> {
  const client = await clientPromise;
  return client.db(process.env.MONGODB_NAME);
}

export async function getCollection<T extends Document>(name: string) {
  const db = await getDatabase();
  return db.collection<T>(name);
}
