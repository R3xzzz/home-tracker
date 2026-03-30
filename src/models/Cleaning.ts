import mongoose from "mongoose";

export interface ICleaning extends mongoose.Document {
  name: string;
  area: "Bawah" | "Atas" | "Dapur";
  date: Date;
  sapu: boolean;
  pel: boolean;
  note?: string;
}

const CleaningSchema = new mongoose.Schema({
  name: { type: String, required: true },
  area: { type: String, enum: ["Bawah", "Atas", "Dapur"], required: true },
  date: { type: Date, default: Date.now },
  sapu: { type: Boolean, default: false },
  pel: { type: Boolean, default: false },
  note: { type: String },
});

export default mongoose.models.Cleaning || mongoose.model<ICleaning>("Cleaning", CleaningSchema);
