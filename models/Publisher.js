import mongoose from "mongoose";

const publisherSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Publisher name is required"],
      trim: true,
      minlength: [2, "Publisher name must be at least 2 characters long"],
    },
    location: {
      type: String,
      required: [true, "Publisher location is required"],
      trim: true,
      minlength: [2, "Publisher location must be at least 2 characters long"],
    },
  },
  {
    timestamps: true,
  },
);

const Publisher = mongoose.model("Publisher", publisherSchema);

export default Publisher;
