import { ObjectId } from 'mongodb';
import { getCollection } from '../../config/db.js';

export async function getAllUsers() {
  const allUsers = getCollection('user');
  return await allUsers
    .find(
      {},
      {
        projection: {
          name: 1,
          email: 1,
          bloodGroup: 1,
          district: 1,
          image: 1,
          role: 1,
          status: 1,
        },
      }
    )
    .toArray();
}

export async function updateUserRoleInDb(id, role) {
  const allUsers = getCollection('user');
  return await allUsers.updateOne(
    { _id: new ObjectId(id) },
    { $set: { role } }
  );
}

export async function updateUserStatusInDb(id, status) {
  const allUsers = getCollection('user');
  return await allUsers.updateOne(
    { _id: new ObjectId(id) },
    { $set: { status } }
  );
}
