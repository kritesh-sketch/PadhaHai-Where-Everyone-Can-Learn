import mongoose from "mongoose";
import {} from "./transaction.constant.js";

const transactionSchema = new mongoose.Schema();

const transactionModel = mongoose.model("Transaction", transactionSchema);

export default transactionModel;
