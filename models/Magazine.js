import mongoose from "mongoose";

const magazineSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Magazine title is required"],
      trim: true,
      minlength: [2, "Magazine title must be at least 2 characters long"],
    },
    issueNumber: {
      type: Number,
      required: [true, "Issue number is required"],
      min: [1, "Issue number must be greater than 0"],
    },
    publisher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Publisher",
      required: [true, "Publisher is required"],
    },
  },
  {
    timestamps: true,
  },
);

const Magazine = mongoose.model("Magazine", magazineSchema);

export default Magazine;
