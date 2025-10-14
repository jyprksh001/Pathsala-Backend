import express from 'express';
import { homeController } from '../controllers/index.js';

const router = express.Router();

router.get('/', homeController);

export default router;