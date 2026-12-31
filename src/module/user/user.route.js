import { Router } from 'express';
import { getUsers } from './user.controller.js';
import { verifyAdmin } from '../../middleware/verifyAdmin.js';

const router = Router();

router.get('/', verifyAdmin, getUsers);

export default router;
