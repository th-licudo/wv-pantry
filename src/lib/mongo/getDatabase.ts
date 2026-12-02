import { type Db, type Document } from "mongodb";
import { connectDB } from "../../../lib/mongo";

export async function getDatabase(): Promise<Db> {
  const client = await connectDB();
  return client.db(process.env.MONGODB_NAME);
}

export async function getCollection<T extends Document>(name: string) {
  const db = await getDatabase();
  return db.collection<T>(name);
}
