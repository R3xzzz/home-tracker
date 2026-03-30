"use server";

import dbConnect from "@/lib/mongodb";
import Cleaning from "@/models/Cleaning";
import { revalidatePath } from "next/cache";
import { verifySession } from "./auth-actions";

export async function getCleaningLogs() {
  await dbConnect();
  const logs = await Cleaning.find({}).sort({ date: -1 }).lean();
  return JSON.parse(JSON.stringify(logs));
}

export async function createCleaningLog(formData: FormData) {

  await dbConnect();
  
  const name = formData.get("name") as string;
  const area = formData.get("area") as string;
  const note = formData.get("note") as string;
  const sapu = formData.get("sapu") === "true";
  const pel = formData.get("pel") === "true";

  if (!name || !area) {
    return { error: "Name and Area are required" };
  }
  
  if (!sapu && !pel) {
    return { error: "At least sapu or pel must be checked" };
  }

  try {
    const newLog = await Cleaning.create({ name, area, sapu, pel, note });
    revalidatePath("/");
    return { success: true, data: JSON.parse(JSON.stringify(newLog)) };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function deleteCleaningLog(id: string) {
  if (!(await verifySession())) throw new Error("Unauthorized");

  await dbConnect();
  
  try {
    await Cleaning.findByIdAndDelete(id);
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function updateCleaningLog(id: string, formData: FormData) {
  if (!(await verifySession())) throw new Error("Unauthorized");

  await dbConnect();
  
  const name = formData.get("name") as string;
  const area = formData.get("area") as string;
  const note = formData.get("note") as string;
  const sapu = formData.get("sapu") === "true";
  const pel = formData.get("pel") === "true";

  if (!sapu && !pel) {
    return { error: "At least sapu or pel must be checked" };
  }

  try {
    const updated = await Cleaning.findByIdAndUpdate(id, { name, area, sapu, pel, note }, { new: true });
    revalidatePath("/");
    return { success: true, data: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { error: error.message };
  }
}
