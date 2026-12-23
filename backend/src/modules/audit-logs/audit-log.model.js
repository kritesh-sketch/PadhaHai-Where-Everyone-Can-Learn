import mongoose from "mongoose";
import {} from "./audit-log.constant.js";

const auditLogSchema = new mongoose.Schema();

const auditLogModel = mongoose.model("Audit-Log", auditLogSchema);

export default auditLogModel;
