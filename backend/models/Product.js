import mongoose from 'mongoose';

const productSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' }, // Supplier
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    price: { type: Number, required: true, default: 0 },
    unit: { type: String, default: 'un' }, // un, kg, m2, etc.
    stock: { type: Number, required: true, default: 0 },
    images: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    rating: { type: Number, required: true, default: 0, set: val => Math.round(val * 10) / 10 },
    numReviews: { type: Number, required: true, default: 0 }
}, {
    timestamps: true
});

const Product = mongoose.model('Product', productSchema);
export default Product;
