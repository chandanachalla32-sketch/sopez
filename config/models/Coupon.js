import mongoose from 'mongoose';

/**
 * Coupon model — supports percentage and flat discount types.
 */
const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  description: { type: String, default: '' },
  discountType: {
    type: String,
    enum: ['percentage', 'flat'],
    default: 'percentage'
  },
  discountValue: { type: Number, required: true },   // % or ₹ amount
  minOrderAmount: { type: Number, default: 0 },       // minimum cart value
  maxDiscount: { type: Number, default: null },        // cap for percentage discounts
  usageLimit: { type: Number, default: null },         // null = unlimited
  usedCount: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  expiresAt: { type: Date, default: null }
}, { timestamps: true });

export default mongoose.model('Coupon', couponSchema);
