import mongoose from "mongoose";
import {} from "./tip.constant.js";

const tipSchema = new mongoose.Schema();

const tipModel = mongoose.model("Tips", tipSchema);

export default tipModel;
