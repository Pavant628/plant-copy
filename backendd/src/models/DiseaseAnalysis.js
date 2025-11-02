import mongoose from 'mongoose';

const DiseaseAnalysisSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    disease_name: { type: String, required: true },
    confidence: { type: Number, required: true },
    severity: { type: String, required: true },
    symptoms: { type: [String], default: [] },
    treatment: { type: [String], default: [] },
    prevention: { type: [String], default: [] },
    timestamp: { type: Date, default: () => new Date() },
  },
  { versionKey: false }
);

export default mongoose.model('DiseaseAnalysis', DiseaseAnalysisSchema, 'plant_analyses');
