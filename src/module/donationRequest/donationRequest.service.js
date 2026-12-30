import { getCollection } from '../../config/db.js';

export async function getAllDonationRequests() {
  const donationRequests = getCollection('donation-request');
  return await donationRequests.find().toArray();
}
