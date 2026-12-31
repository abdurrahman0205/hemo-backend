import { getCollection } from '../../config/db.js';

export async function getAllUsers() {
  const allUsers = getCollection('user');
  return await allUsers.find({}, { projection: { name: 1, email: 1 } }).toArray();
}