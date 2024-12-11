import { MongoClient } from "mongodb";
import dotenv from 'dotenv';
import { Console } from "console";

dotenv.config();

const uri: string = process.env.MONGODB_URI as string;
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

