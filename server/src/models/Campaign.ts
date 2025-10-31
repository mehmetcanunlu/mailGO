import { Schema, model, models } from "mongoose";

const CampaignSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    clickCount: { type: Number, default: 0 },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    targetLink: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export type CampaignType = {
  _id: string;
  name: string;
  description?: string;
  clickCount: number;
  category: string;
  targetLink: string;
  createdAt: Date;
  updatedAt: Date;
};

export const Campaign =
  models.Campaign || model("Campaign", CampaignSchema);

