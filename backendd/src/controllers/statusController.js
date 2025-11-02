import { v4 as uuidv4 } from 'uuid';
import StatusCheck from '../models/StatusCheck.js';

export async function createStatus(req, res, next) {
  try {
    const { client_name } = req.body || {};
    if (!client_name) return res.status(400).json({ message: 'client_name is required' });

    const statusObj = {
      id: uuidv4(),
      client_name,
      timestamp: new Date(),
    };

    await StatusCheck.create(statusObj);
    res.json(statusObj);
  } catch (err) {
    next(err);
  }
}

export async function listStatus(_req, res, next) {
  try {
    const rows = await StatusCheck.find().sort({ timestamp: -1 }).limit(1000).lean();
    res.json(rows);
  } catch (err) {
    next(err);
  }
}
