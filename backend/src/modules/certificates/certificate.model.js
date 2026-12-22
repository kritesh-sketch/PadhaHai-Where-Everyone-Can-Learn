import mongoose from "mongoose";
import {} from "./certificate.constants.js";

const certificateSchema = new mongoose.Schema();

const certificateModel = mongoose.model("Certificate", certificateSchema);

export default certificateModel;
