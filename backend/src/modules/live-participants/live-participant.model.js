import mongoose from "mongoose";
import {} from "./live-participant.constant.js";

const liveParticipantSchema = new mongoose.Schema();

const liveParticipantModel = mongoose.model("Course", liveParticipantSchema);

export default liveParticipantModel;
