import { getAllDonationRequests } from './donationRequest.service.js';

export async function getDonationRequests(req, res) {
  const data = await getAllDonationRequests();
  res.send(data);
}
