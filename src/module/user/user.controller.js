import {
  getAllUsers,
  updateUserRoleInDb,
  updateUserStatusInDb,
} from './user.service.js';

const ALLOWED_ROLES = ['donor', 'volunteer', 'admin'];
const ALLOWED_STATUSES = ['active', 'blocked'];

export async function getUsers(req, res) {
  try {
    const data = await getAllUsers();
    res.send(data);
  } catch (error) {
    res.status(500).send({ msg: 'Failed to fetch users' });
  }
}

export async function changeUserRole(req, res) {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!ALLOWED_ROLES.includes(role)) {
      return res.status(400).send({ msg: 'Invalid role' });
    }

    const result = await updateUserRoleInDb(id, role);
    if (result.matchedCount === 0) {
      return res.status(404).send({ msg: 'User not found' });
    }

    res.send({ msg: `Role updated to ${role}`, result });
  } catch (error) {
    res.status(500).send({ msg: 'Failed to update role' });
  }
}

export async function changeUserStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).send({ msg: 'Invalid status' });
    }

    const result = await updateUserStatusInDb(id, status);
    if (result.matchedCount === 0) {
      return res.status(404).send({ msg: 'User not found' });
    }

    res.send({ msg: `Status updated to ${status}`, result });
  } catch (error) {
    res.status(500).send({ msg: 'Failed to update status' });
  }
}
