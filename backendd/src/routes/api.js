import { Router } from 'express';
import multer from 'multer';
import { createStatus, listStatus } from '../controllers/statusController.js';
import { analyzeBase64, analyzeUpload, listAnalyses } from '../controllers/analysisController.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', (_req, res) => {
  res.json({ message: 'Plant Disease Detection API' });
});

router.post('/status', createStatus);
router.get('/status', listStatus);

router.post('/analyze', analyzeBase64);
router.post('/analyze-upload', upload.single('file'), analyzeUpload);
router.get('/analyses', listAnalyses);

export default router;
