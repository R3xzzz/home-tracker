import mongoose from "mongoose";

export interface IItem extends mongoose.Document {
  name: string;
  item: string;
  date: Date;
}

const ItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  item: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

export default mongoose.models.Item || mongoose.model<IItem>("Item", ItemSchema);
