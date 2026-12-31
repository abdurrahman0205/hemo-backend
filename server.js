import 'dotenv/config';
import { connectToMongoDB } from './src/config/db.js';
import app from './src/app.js';

const port = 5001 || process.env.PORT;

await connectToMongoDB();

app.listen(port, () => {
  console.log('Server is running...');
});


export default app