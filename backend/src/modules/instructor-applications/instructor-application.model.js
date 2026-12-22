import mongoose from "mongoose";
import {} from "./instructor-application.constant.js";

const instructorApplicationSchema = new mongoose.Schema();

const instructorApplicationModel = mongoose.model(
  "Instructor Application",
  instructorApplicationSchema,
);

export default instructorApplicationModel;
