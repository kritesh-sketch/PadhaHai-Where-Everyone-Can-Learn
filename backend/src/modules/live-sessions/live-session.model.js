import mongoose from "mongoose";
import {} from "./live-session.constant.js";
import liveParticipantModel from "../live-participants/live-participant.model.js";

const liveSessionSchema = new mongoose.Schema();

const liveSessionModel = mongoose.model("Course", liveSessionSchema);

export default liveSessionModel;
