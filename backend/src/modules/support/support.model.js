import mongoose from "mongoose";
import {} from "./support.constant.js";

const supportSchema = new mongoose.Schema();

const supportModel = mongoose.model("Spport", supportSchema);

export default supportModel;
