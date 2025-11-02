import mongoose from 'mongoose';

const StatusCheckSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    client_name: { type: String, required: true },
    timestamp: { type: Date, default: () => new Date() },
  },
  { versionKey: false }
);

export default mongoose.model('StatusCheck', StatusCheckSchema, 'status_checks');
