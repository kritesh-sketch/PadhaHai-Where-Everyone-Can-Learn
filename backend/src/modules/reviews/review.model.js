import mongoose from "mongoose";
import {} from "./review.constants.js";

const reviewSchema = new mongoose.Schema();

const reviewModel = mongoose.model("Review", reviewSchema);

export default reviewModel;
