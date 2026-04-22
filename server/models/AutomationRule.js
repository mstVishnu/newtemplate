import mongoose from 'mongoose';

const automationRuleSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    trigger: { type: String, required: true },
    actions: { type: Array, default: [] },
    conditions: { type: Array, default: [] },
    condition_logic: { type: String, default: 'AND' },
    stop_if_customer_replies: { type: Boolean, default: false },
    stop_for_24_hours: { type: Boolean, default: false },
    stop_once_per_conversation: { type: Boolean, default: false },
    stop_until_agent_responds: { type: Boolean, default: false },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    lastActive: { type: String, default: 'Never' },
    vendorId: { type: String },
    userId: { type: String }
  },
  {
    timestamps: true,
  }
);

const AutomationRule = mongoose.model('AutomationRule', automationRuleSchema);

export default AutomationRule;
