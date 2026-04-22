import mongoose from 'mongoose';

const stageSchema = mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    vendorId: { type: String },
    userId: { type: String },
  },
  {
    timestamps: true,
  }
);

const Stage = mongoose.model('Stage', stageSchema);

export default Stage;
