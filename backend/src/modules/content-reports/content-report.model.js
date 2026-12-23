import mongoose from "mongoose";
import {} from "./content-report.constant.js";

const contentReportSchema = new mongoose.Schema();

const contentReportModel = mongoose.model(
  "Content-Report",
  contentReportSchema,
);

export default contentReportModel;
