import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rating: { type: Number, min: 1, max: 5 },
  comment: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  subcategory: { type: String },
  price: { type: Number, required: true },
  mrp: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  stock: { type: Number, default: 10 },
  images: [{ type: String }],
  tags: [{ type: String }],
  highlights: [{ type: String }],
  specifications: [{ key: String, value: String }],
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  reviews: [reviewSchema],
  isFeatured: { type: Boolean, default: false },
  isNew: { type: Boolean, default: false },
  dealOfTheDay: { type: Boolean, default: false },
  shippingDays: { type: Number, default: 3 },
  sold: { type: Number, default: 0 }
}, { timestamps: true, suppressReservedKeysWarning: true });

export default mongoose.model('Product', productSchema);
