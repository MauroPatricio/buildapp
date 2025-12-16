import mongoose from 'mongoose';

const orderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' }, // Customer
    orderItems: [
        {
            name: { type: String, required: true },
            qty: { type: Number, required: true },
            image: { type: String, required: true },
            price: { type: Number, required: true },
            product: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Product' },
            supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // To track which supplier fulfills this item
        }
    ],
    shippingAddress: {
        address: { type: String, required: true },
        city: { type: String, required: true },
        postalCode: { type: String, required: true },
        country: { type: String, required: true },
        location: { // GeoJSON for delivery
            type: { type: String, default: 'Point' },
            coordinates: [Number]
        }
    },
    paymentMethod: { type: String, required: true },
    paymentResult: { // From gateway
        id: { type: String },
        status: { type: String },
        update_time: { type: String },
        email_address: { type: String }
    },
    taxPrice: { type: Number, default: 0.0 },
    shippingPrice: { type: Number, default: 0.0 },
    totalPrice: { type: Number, default: 0.0 },
    isPaid: { type: Boolean, default: false },
    paidAt: { type: Date },
    isDelivered: { type: Boolean, default: false },
    deliveredAt: { type: Date },
    status: {
        type: String,
        enum: ['Pending', 'Processing', 'In Transit', 'Delivered', 'Cancelled'],
        default: 'Pending'
    },
    courier: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Assigned Courier
}, {
    timestamps: true
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
