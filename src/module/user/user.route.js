import { Router } from 'express';
import { verifyAdmin } from '../../middleware/verifyAdmin.js';
import {
  getUsers,
  changeUserRole,
  changeUserStatus,
} from './user.controller.js';

const router = Router();

router.get('/', verifyAdmin, getUsers);
router.patch('/:id/role', verifyAdmin, changeUserRole);
router.patch('/:id/status', verifyAdmin,changeUserStatus);

export default router;
