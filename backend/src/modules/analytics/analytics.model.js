import mongoose from "mongoose";
import {} from "./analytics.constant.js";

const analyticsSchema = new mongoose.Schema();

const analyticsModel = mongoose.model("Analytics", analyticsSchema);

export default analyticsModel;
