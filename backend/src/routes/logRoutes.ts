import express from 'express';
import { verifyToken } from '../../lib/verifyToken';
import { getAllLogs } from '../controllers/logController';

const router = express.Router();
router.get('/',verifyToken, getAllLogs);

export default router;