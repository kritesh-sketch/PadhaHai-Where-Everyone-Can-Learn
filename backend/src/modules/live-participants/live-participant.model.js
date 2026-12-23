import mongoose from "mongoose";
import {} from "./live-participant.constant.js";

const liveParticipantSchema = new mongoose.Schema();

const liveParticipantModel = mongoose.model(
  "Live-Participate",
  liveParticipantSchema,
);

export default liveParticipantModel;
