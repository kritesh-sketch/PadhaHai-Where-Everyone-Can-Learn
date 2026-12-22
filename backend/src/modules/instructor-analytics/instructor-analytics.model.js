import mongoose from "mongoose";
import {} from "./instructor-analytics.constant.js";

const instructoAnalyticsSchema = new mongoose.Schema();

const instructorAnalyticsModel = mongoose.model(
  "Instructor Analytics",
  instructoAnalyticsSchema,
);

export default instructorAnalyticsModel;
