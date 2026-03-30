"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { createCleaningLog, updateCleaningLog } from "@/actions/cleaning-actions";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

export function CleaningForm({ isAdmin, existingLog }: { isAdmin: boolean, existingLog?: any }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [name, setName] = useState(existingLog?.name || "");
  const [area, setArea] = useState(existingLog?.area || "Bawah");
  const [sapu, setSapu] = useState(existingLog?.sapu || false);
  const [pel, setPel] = useState(existingLog?.pel || false);
  const [note, setNote] = useState(existingLog?.note || "");
  
  if (!isAdmin && existingLog) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sapu && !pel) {
      toast.error("Please specify at least Sapu or Pel");
      return;
    }
    
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("area", area);
    formData.append("sapu", sapu.toString());
    formData.append("pel", pel.toString());
    formData.append("note", note);

    try {
      const result = existingLog
        ? await updateCleaningLog(existingLog._id, formData)
        : await createCleaningLog(formData);
        
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(existingLog ? "Log updated!" : "Cleaning log added!");
        setOpen(false);
        if (!existingLog) {
          setName("");
          setNote("");
          setSapu(false);
          setPel(false);
        }
      }
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {existingLog ? (
          <Button variant="outline" size="sm" className="h-8 px-3 rounded-full text-xs">Edit</Button>
        ) : (
          <Button className="rounded-full shadow-sm bg-secondary text-secondary-foreground hover:bg-secondary/80">
            <Sparkles className="w-4 h-4 mr-2" /> Log Cleaning
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rounded-3xl">
        <DialogHeader>
          <DialogTitle>{existingLog ? "Edit Cleaning Log" : "Log Cleaning Duty"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="space-y-2">
            <Label>Cleaner Name</Label>
            <Input 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="E.g. Ali"
              required 
              className="rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label>Area</Label>
            <Select value={area} onValueChange={setArea} required>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Select Area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Bawah">Lantai Bawah</SelectItem>
                <SelectItem value="Atas">Lantai Atas</SelectItem>
                <SelectItem value="Dapur">Dapur</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-3">
            <Label>Tasks Done</Label>
            <div className="flex gap-6 bg-muted/30 p-4 rounded-2xl border border-border/50">
              <div className="flex items-center space-x-3">
                <Checkbox id={`sapu-${existingLog?._id}`} checked={sapu} onCheckedChange={(c) => setSapu(c as boolean)} className="w-5 h-5 rounded-md" />
                <Label htmlFor={`sapu-${existingLog?._id}`} className="cursor-pointer font-medium text-base">🧹 Sapu</Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id={`pel-${existingLog?._id}`} checked={pel} onCheckedChange={(c) => setPel(c as boolean)} className="w-5 h-5 rounded-md" />
                <Label htmlFor={`pel-${existingLog?._id}`} className="cursor-pointer font-medium text-base">💧 Pel</Label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Note (Optional)</Label>
            <Input 
              value={note} 
              onChange={(e) => setNote(e.target.value)} 
              placeholder="e.g. Sabun pel habis"
              className="rounded-xl"
            />
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="rounded-xl mt-4">Cancel</Button>
            <Button type="submit" disabled={loading} className="rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 mt-4">
              {loading ? "Saving..." : "Save Log"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
