import mongoose from 'mongoose';
const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, default: '', maxlength: 1000 },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' }
}, { timestamps: true });
export default mongoose.model('Task', taskSchema);
