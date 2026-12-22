import mongoose from "mongoose";
import {} from "./notification.constants.js";

const notificationSchema = new mongoose.Schema();

const notificationModel = mongoose.model("Notification", notificationSchema);

export default notificationModel;
