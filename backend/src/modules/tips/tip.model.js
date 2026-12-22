import mongoose from "mongoose";
import {} from "./tip.constant.js";

const tipSchema = new mongoose.Schema();

const tipModel = mongoose.model("Course", tipSchema);

export default tipModel;
