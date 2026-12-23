import mongoose from "mongoose";
import {} from "./live-session.constant.js";

const liveSessionSchema = new mongoose.Schema();

const liveSessionModel = mongoose.model("Live-Session", liveSessionSchema);

export default liveSessionModel;
