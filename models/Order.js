import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    ref: "user",
  },
  items: [
    {
      product: { type: String, required: true, ref: "product" },
      quantity: { type: Number, required: true },
    },
  ],
  amount: { type: Number, required: true },
  address: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipcode: { type: String, required: true },
    phone: { type: String, required: true },
  },
  status: { type: String, required: true, default: "Order Placed" },
  paymentMethod: { type: String, required: true, default: "COD" },
  payment: { type: Boolean, required: true, default: false },
  date: { type: Number, required: true },
});

// Delete cached model to force schema update
if (mongoose.models.order) {
  delete mongoose.models.order;
}

const Order = mongoose.model("order", orderSchema);

export default Order;
