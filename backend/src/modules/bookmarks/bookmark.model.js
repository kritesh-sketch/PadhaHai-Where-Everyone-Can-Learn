import mongoose from "mongoose";
import { CONTENT_TYPES } from "./bookmark.constants";

const bookmarkSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    targetType: {
      type: String,
      enum: CONTENT_TYPES,
      required: true,
    },

    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Prevent duplicate bookmarks
bookmarkSchema.index({ user: 1, targetType: 1, targetId: 1 }, { unique: true });

const bookmarkModel = mongoose.model("Bookmark", bookmarkSchema);

export default bookmarkModel;
