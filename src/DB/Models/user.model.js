import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
      lowercase: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
    },
    password: {
      type: String,
      minLength: [6, `password is too short`],
    },
    age: Number,
    confirmed: Boolean,
    gender: {
      type: String,
      enum: {
        values: ["male", "female"],
        message: `invalid gender only male or female `,
      },
      default: "male",
      lowercase: true,
    },
  },
  {
    strict: true,
    timestamps: {
      updatedAt: false,
      autocreate: true,
    },
    optimisticConcurrency: true,
  }
);

const userModel = mongoose.models.user || mongoose.model("user", userSchema);
userModel.syncIndexes();
export default userModel;
