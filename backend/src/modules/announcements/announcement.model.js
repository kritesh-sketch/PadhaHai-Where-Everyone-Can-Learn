import mongoose from "mongoose";
import {} from "./announcement.constant.js";

const announcementSchema = new mongoose.Schema();

const announcementModel = mongoose.model("Announcement", announcementSchema);

export default announcementModel;
