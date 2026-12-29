import express from 'express'
import cors from 'cors'
import { MongoClient } from 'mongodb';
import 'dotenv/config'


const app = express();
const client = new MongoClient(process.env.DB_URL);
const port = 5001 || process.env.PORT;

app.use(cors());
app.use(express.json());



export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

const mongoClient = await connectToMongoDB();
const db = mongoClient.db('hemo')

const donationRequests = db.collection('donation-request')


app.get('/', (req, res) => {
  res.json('{message: Server is running}')
})

app.get('/donation-request', async (req, res) => {
  const data = await donationRequests.find().toArray();

  res.send(data)

})




app.listen(port, () => {
  console.log('Server is running...');
})