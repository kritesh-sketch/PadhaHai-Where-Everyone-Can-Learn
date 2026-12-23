import mongoose from "mongoose";
import {} from "./resource.constants.js";

const resourceSchema = new mongoose.Schema();

const resourceModel = mongoose.model("Resource", resourceSchema);

export default resourceModel;
