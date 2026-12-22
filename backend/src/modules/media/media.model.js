import mongoose from "mongoose";
import {} from "./media.constant.js";

const mediaSchema = new mongoose.Schema();

const mediaModel = mongoose.model("Media", mediaSchema);

export default mediaModel;
