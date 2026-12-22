import mongoose from "mongoose";
import {} from "./feedback.constant.js";

const feedbackSchema = new mongoose.Schema();

const feedbackModel = mongoose.model("Feedback", feedbackSchema);

export default feedbackModel;
