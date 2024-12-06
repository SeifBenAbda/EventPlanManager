import { MongoClient } from "mongodb";

// if (!process.env.MONGODB_URI) {
//   throw new Error("Please define the MONGODB_URI environment variable in .env.local");
// }

const uri: string = "mongodb+srv://dinhthehuy51:Fti1IFCod4sKIjBQ@cluster0.c6phl.mongodb.net/";
const options = {};

// eslint-disable-next-line prefer-const
let client: MongoClient = new MongoClient(uri, options);
let clientPromise: Promise<MongoClient> = client.connect(); // eslint-disable-line

declare global {
  const _mongoClientPromise: Promise<MongoClient>;
}

export default clientPromise;
