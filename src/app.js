import express from 'express';
import cors from 'cors';
import donationRequestRoute from './module/donationRequest/donationRequest.route.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json('{message: Server is running}');
});

app.use('/api/donation-request', donationRequestRoute);

export default app;
