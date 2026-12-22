import mongoose from "mongoose";
import {} from "./audit-log.constant.js";

const auditLogSchema = new mongoose.Schema();

const auditLogModel = mongoose.model("Course", auditLogSchema);

export default auditLogModel;
