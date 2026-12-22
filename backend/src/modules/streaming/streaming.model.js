import mongoose from "mongoose";
import {} from "./streaming.constants.js";

const streamingSchema = new mongoose.Schema();

const streamingModel = mongoose.model("Streaming", streamingSchema);

export default streamingModel;
