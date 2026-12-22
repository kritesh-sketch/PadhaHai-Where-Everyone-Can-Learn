import mongoose from "mongoose";
import {} from "./setting.constant.js";

const settingSchema = new mongoose.Schema();

const settingModel = mongoose.model("Setting", settingSchema);

export default settingModel;
