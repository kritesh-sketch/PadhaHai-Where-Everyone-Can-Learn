import mongoose from "mongoose";
import {} from "./comment.constants.js";

const commentSchema = new mongoose.Schema();

const commentModel = mongoose.model("Comment", commentSchema);

export default commentModel;
