import mongoose from "mongoose";
import {} from "./content-report.constant.js";

const contentReportSchema = new mongoose.Schema();

const contentReportModel = mongoose.model("Course", contentReportSchema);

export default contentReportModel;
