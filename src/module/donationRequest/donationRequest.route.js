import { Router } from 'express';
import { getDonationRequests } from './donationRequest.controller.js';

const router = Router();

router.get('/', getDonationRequests);

export default router;
