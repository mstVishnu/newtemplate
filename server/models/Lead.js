import mongoose from 'mongoose';

const leadSchema = mongoose.Schema(
  {
    first_name: { type: String, required: true },
    last_name: { type: String },
    phone_number: { type: String, required: true },
    email: { type: String },
    source: { type: String, default: 'Direct' },
    status: { type: String, default: 'New Lead' },
    priority: { type: String, default: 'Medium' },
    priority_score: { type: Number, default: 0 },
    agentName: { type: String, default: 'Admin User' },
    vendorId: { type: String },
    userId: { type: String },
    notes: [
        {
            name: { type: String, required: true },
            content: { type: String, required: true },
            createdAt: { type: Date, default: Date.now }
        }
    ],
  },
  {
    timestamps: true,
  }
);

const Lead = mongoose.model('Lead', leadSchema);

export default Lead;
