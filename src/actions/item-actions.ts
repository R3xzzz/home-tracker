"use server";

import dbConnect from "@/lib/mongodb";
import Item from "@/models/Item";
import { revalidatePath } from "next/cache";
import { verifySession } from "./auth-actions";

export async function getItems() {
  await dbConnect();
  const items = await Item.find({}).sort({ date: -1 }).lean();
  return JSON.parse(JSON.stringify(items));
}

export async function createItem(formData: FormData) {

  await dbConnect();
  
  const name = formData.get("name") as string;
  const item = formData.get("item") as string;

  if (!name || !item) {
    return { error: "Name and Item are required" };
  }

  try {
    const newItem = await Item.create({ name, item });
    revalidatePath("/");
    return { success: true, data: JSON.parse(JSON.stringify(newItem)) };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function deleteItem(id: string) {
  if (!(await verifySession())) throw new Error("Unauthorized");

  await dbConnect();
  
  try {
    await Item.findByIdAndDelete(id);
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function updateItem(id: string, formData: FormData) {
  if (!(await verifySession())) throw new Error("Unauthorized");

  await dbConnect();
  
  const name = formData.get("name") as string;
  const item = formData.get("item") as string;

  try {
    const updated = await Item.findByIdAndUpdate(id, { name, item }, { new: true });
    revalidatePath("/");
    return { success: true, data: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { error: error.message };
  }
}
