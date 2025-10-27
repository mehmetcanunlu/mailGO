import { Schema, model, models } from "mongoose";

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

export type CategoryType = {
  _id: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
};

export const Category = models.Category || model("Category", CategorySchema);
