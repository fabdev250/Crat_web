import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["order", "training", "project", "message"],
      required: true,
      index: true,
    },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    emailNotification: {
      type: String,
      enum: ["pending", "sent", "failed", "not-sent"],
      default: "pending",
    },
    legacyId: { type: String, unique: true, sparse: true },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model("Submission", submissionSchema);
