"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createItem, updateItem } from "@/actions/item-actions";
import { toast } from "sonner";
import { Plus } from "lucide-react";

export function ItemForm({ 
  isAdmin, 
  existingItem 
}: { 
  isAdmin: boolean;
  existingItem?: any 
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const defaultItems = ["Gas", "Galon", "Dish Soap", "Dish Sponge"];
  const isCustom = existingItem && !defaultItems.includes(existingItem.item);

  const [name, setName] = useState(existingItem?.name || "");
  const [presetItem, setPresetItem] = useState(isCustom ? "custom" : (existingItem?.item || "Gas"));
  const [customItem, setCustomItem] = useState(isCustom ? existingItem.item : "");
  
  if (!isAdmin && existingItem) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const finalItem = presetItem === "custom" ? customItem : presetItem;
    if (!finalItem.trim()) {
      toast.error("Item name is required");
      setLoading(false);
      return;
    }
    
    const formData = new FormData();
    formData.append("name", name);
    formData.append("item", finalItem);

    try {
      const result = existingItem 
        ? await updateItem(existingItem._id, formData)
        : await createItem(formData);
        
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(existingItem ? "Item updated!" : "Item added!");
        setOpen(false);
        if (!existingItem) {
          setName("");
          setPresetItem("Gas");
          setCustomItem("");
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
        {existingItem ? (
          <Button variant="outline" size="sm" className="h-8 px-3 rounded-full text-xs">Edit</Button>
        ) : (
          <Button className="rounded-full shadow-sm">
            <Plus className="w-4 h-4 mr-2" /> Add Purchase
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rounded-3xl">
        <DialogHeader>
          <DialogTitle>{existingItem ? "Edit Purchase" : "Add Purchase"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label>Buyer Name</Label>
            <Input 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="E.g. Ali"
              required 
              className="rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label>Item Category</Label>
            <Select value={presetItem} onValueChange={setPresetItem} required>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Select item" />
              </SelectTrigger>
              <SelectContent>
                {defaultItems.map(i => (
                  <SelectItem key={i} value={i}>{i}</SelectItem>
                ))}
                <SelectItem value="custom">Lainnya (Custom)</SelectItem>
              </SelectContent>
            </Select>
            {presetItem === "custom" && (
              <Input 
                placeholder="Or type custom item..." 
                value={customItem} 
                onChange={(e) => setCustomItem(e.target.value)}
                required
                className="rounded-xl mt-2"
              />
            )}
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="rounded-xl">Cancel</Button>
            <Button type="submit" disabled={loading} className="rounded-xl bg-primary hover:bg-primary/90">
              {loading ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
