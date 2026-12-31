import { getAllUsers } from './user.service.js';

export async function getUsers(req, res) {
  const data = await getAllUsers();
  res.send(data);
}
