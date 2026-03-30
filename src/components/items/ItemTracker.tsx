"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ItemForm } from "./ItemForm";
import { format } from "date-fns";
import { Trash2 } from "lucide-react";
import { deleteItem } from "@/actions/item-actions";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ItemTracker({ items, isAdmin }: { items: any[], isAdmin: boolean }) {
  // Group items by item category
  const groupedItems = items.reduce((acc, current) => {
    const key = current.item;
    if (!acc[key]) acc[key] = [];
    acc[key].push(current);
    return acc;
  }, {} as Record<string, any[]>);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;
    const result = await deleteItem(id);
    if (result.error) toast.error(result.error);
    else toast.success("Deleted successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-foreground/80">Household Items</h2>
        <ItemForm isAdmin={isAdmin} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(groupedItems).map(([itemName, h]) => {
          const history = h as any[];
          const lastBuyer = history[0]; 
          
          return (
            <Card key={itemName} className="rounded-3xl shadow-sm border-muted overflow-hidden bg-card/80 backdrop-blur-xl">
              <CardHeader className="bg-primary/10 border-b border-primary/5 pb-4">
                <CardTitle className="flex justify-between items-center text-primary">
                  <span className="text-xl font-semibold">{itemName}</span>
                  <span className="text-xs font-medium text-primary-foreground bg-primary px-3 py-1 rounded-full shadow-sm">
                    Last: {lastBuyer.name}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 px-4 pb-4">
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-1">History</h4>
                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {history.map((entry: any) => (
                      <div key={entry._id} className="flex justify-between items-center p-3 rounded-2xl bg-muted/40 border-2 border-transparent hover:border-primary/10 hover:bg-muted/60 transition-all group">
                        <div>
                          <p className="font-semibold text-sm">{entry.name}</p>
                          <p className="text-xs text-muted-foreground/80 mt-0.5">{format(new Date(entry.date), "MMM d, yyyy")}</p>
                        </div>
                        {isAdmin && (
                          <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                            <ItemForm isAdmin={isAdmin} existingItem={entry} />
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10 rounded-full" onClick={() => handleDelete(entry._id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {items.length === 0 && (
          <div className="col-span-full py-16 text-center shadow-sm bg-card/50 text-muted-foreground border-2 border-dashed border-muted-foreground/20 rounded-3xl">
            <p className="mb-2">No household items tracked yet.</p>
            {isAdmin && <p className="text-xs">Click "Add Purchase" to get started.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
