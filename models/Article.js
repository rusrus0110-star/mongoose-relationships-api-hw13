import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Article title is required"],
      trim: true,
      minlength: [2, "Article title must be at least 2 characters long"],
    },
    content: {
      type: String,
      required: [true, "Article content is required"],
      trim: true,
      minlength: [5, "Article content must be at least 5 characters long"],
    },
    tags: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Article = mongoose.model("Article", articleSchema);

export default Article;
