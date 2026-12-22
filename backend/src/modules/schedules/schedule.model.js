import mongoose from "mongoose";
import {} from "./schedule.constants.js";

const scheduleSchema = new mongoose.Schema();

const scheduleModel = mongoose.model("Course", scheduleSchema);

export default scheduleModel;
