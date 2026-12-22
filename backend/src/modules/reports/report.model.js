import mongoose from "mongoose";
import {} from "./report.constant.js";

const reportSchema = new mongoose.Schema();

const reportModel = mongoose.model("Report", reportSchema);

export default reportModel;
