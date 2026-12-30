import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.DB_URL);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

export function getDb() {
  return client.db('hemo');
}

export function getCollection(collectionName) {
  return getDb().collection(collectionName);
}
