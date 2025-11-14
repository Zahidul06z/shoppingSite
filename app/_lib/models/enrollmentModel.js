import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  transactionId: String,
  amount: Number,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  productName: String,
  status: {
    type: String,
    default: "pending",
  },
});

const Payment =  mongoose.models.Payment || mongoose.model("Payment", paymentSchema);


export default Payment;

