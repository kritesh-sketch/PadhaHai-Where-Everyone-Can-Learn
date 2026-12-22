import mongoose from "mongoose";
import {} from "./home.constants.js";

const homeSchema = new mongoose.Schema();

const homeModel = mongoose.model("Home", homeSchema);

export default homeModel;
