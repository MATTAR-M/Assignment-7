import mongoose from "mongoose";

const logSchema = new mongoose.Schema(
  {
    message: String,
  },
  {
    capped: {
      size: 1048576,
      max: 5000,
    },
    timestamps: true,
  }
);

const logModel = mongoose.models.log || mongoose.model("log", logSchema);
export default logModel;
