import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      index: true,
    },
    author: {
      type: String,
    },
    year: {
      type: Number,
    },
    genres: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const bookModel = mongoose.models.book || mongoose.model("book", bookSchema);
export default bookModel;
