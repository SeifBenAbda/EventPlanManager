import { MongoClient } from "mongodb";

// if (!process.env.MONGODB_URI) {
//   throw new Error("Please define the MONGODB_URI environment variable in .env.local");
// }

const uri: string = "mongodb+srv://dinhthehuy51:Fti1IFCod4sKIjBQ@cluster0.c6phl.mongodb.net/";
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
    global._mongoClientPromise = clientPromise;
} else {
    clientPromise = global._mongoClientPromise;
}

export default async function getClientPromise(): Promise<MongoClient> {
    return clientPromise;
}

declare global {
  var _mongoClientPromise: Promise<MongoClient>;
}

