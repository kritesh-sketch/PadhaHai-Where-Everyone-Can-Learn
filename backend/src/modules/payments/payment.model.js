import mongoose from "mongoose";
import {} from "./payment.constants.js";

const paymentSchema = new mongoose.Schema();

const paymentModel = mongoose.model("Payment", paymentSchema);

export default paymentModel;
