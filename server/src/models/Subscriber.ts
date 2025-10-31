import { Schema, model, models } from "mongoose";

const SubscriberSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    surname: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    isUnsubscribed: {
      type: Boolean,
      default: false,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: false,
    },
    analytics: {
      clickCount: { type: Number, default: 0 },
      totalSentEmails: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

SubscriberSchema.index({ email: 1 }, { unique: true });

export const Subscriber =
  models.Subscriber || model("Subscriber", SubscriberSchema);
