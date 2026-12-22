import mongoose from "mongoose";
import {} from "./search.constant.js";

const searchSchema = new mongoose.Schema();

const searchModel = mongoose.model("Course", searchSchema);

export default searchModel;
