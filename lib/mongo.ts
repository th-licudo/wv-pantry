import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI as string;

if(!MONGODB_URI){
  throw new Error("Missing MONGODB_URI environment variable");
}

declare global {
  var mongoose: any;
}

let cached = global.mongoose;

if(!cached){
  cached = global.mongoose = {conn: null, promise: null};
}

export async function connectDB(){
  if(cached.conn){
    return cached.conn;
  }

  cached.promise = mongoose.connect(MONGODB_URI);
  cached.conn = await cached.promise;

  return cached.conn;
}