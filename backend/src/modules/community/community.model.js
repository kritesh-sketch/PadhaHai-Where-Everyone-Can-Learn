import mongoose from "mongoose";
import {} from "./community.constant.js";

const communitySchema = new mongoose.Schema();

const communityModel = mongoose.model("Community", communitySchema);

export default communityModel;
