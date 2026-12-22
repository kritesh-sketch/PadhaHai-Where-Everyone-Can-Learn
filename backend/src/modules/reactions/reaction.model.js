import mongoose from "mongoose";
import {} from "./reaction.constant.js";

const reactionSchema = new mongoose.Schema();

const reactionModel = mongoose.model("Reaction", reactionSchema);

export default reactionModel;
