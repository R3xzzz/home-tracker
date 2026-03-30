"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CleaningForm } from "./CleaningForm";
import { format } from "date-fns";
import { Trash2 } from "lucide-react";
import { deleteCleaningLog } from "@/actions/cleaning-actions";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function CleaningTracker({ logs, isAdmin }: { logs: any[], isAdmin: boolean }) {
  // Group logs by area
  const groupedLogs = logs.reduce((acc, current) => {
    const key = current.area;
    if (!acc[key]) acc[key] = [];
    acc[key].push(current);
    return acc;
  }, {} as Record<string, any[]>);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this log?")) return;
    const result = await deleteCleaningLog(id);
    if (result.error) toast.error(result.error);
    else toast.success("Deleted successfully");
  };

  const areas = ["Bawah", "Atas", "Dapur"];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-foreground/80">Cleaning Duty</h2>
        <CleaningForm isAdmin={isAdmin} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {areas.map((areaName) => {
          const history = groupedLogs[areaName] || [];
          const lastCleaner = history.length > 0 ? history[0] : null;

          return (
            <Card key={areaName} className="rounded-3xl shadow-sm border-muted overflow-hidden bg-card/80 backdrop-blur-sm">
              <CardHeader className="bg-secondary/20 pb-4 border-b border-secondary/10">
                <CardTitle className="flex justify-between items-center text-secondary-foreground">
                  <span className="text-xl font-semibold">{areaName === "Bawah" ? "Lantai Bawah" : areaName === "Atas" ? "Lantai Atas" : "Dapur"}</span>
                  {lastCleaner && (
                    <span className="text-xs font-medium text-secondary bg-background/80 px-3 py-1 rounded-full shadow-sm">
                      Last: {lastCleaner.name}
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 px-4 pb-4">
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-1">Log History</h4>
                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                    {history.length > 0 ? history.map((entry: any) => (
                      <div key={entry._id} className="flex flex-col p-3 rounded-2xl bg-muted/40 border-2 border-transparent hover:border-secondary/20 hover:bg-muted/60 transition-all group gap-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-sm">{entry.name}</p>
                            <p className="text-xs text-muted-foreground/80 font-medium mt-0.5">{format(new Date(entry.date), "MMM d, p")}</p>
                          </div>
                          {isAdmin && (
                            <div className="flex gap-1 shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                              <CleaningForm isAdmin={isAdmin} existingLog={entry} />
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10 rounded-full" onClick={() => handleDelete(entry._id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                        <div className="flex bg-background/80 shadow-sm rounded-xl px-2.5 py-1.5 text-xs font-semibold gap-3 border border-border/50">
                           <span className={entry.sapu ? "text-foreground" : "text-muted-foreground/50 line-through"}>🧹 Sapu {entry.sapu ? "✔" : "❌"}</span>
                           <span className={entry.pel ? "text-foreground" : "text-muted-foreground/50 line-through"}>💧 Pel {entry.pel ? "✔" : "❌"}</span>
                        </div>
                        {entry.note && (
                          <p className="text-xs text-accent-foreground/80 bg-accent/10 px-2.5 py-2 rounded-xl border border-accent/20">
                            {entry.note}
                          </p>
                        )}
                      </div>
                    )) : (
                      <div className="text-center text-sm font-medium text-muted-foreground/60 py-8 border-2 border-dashed border-muted-foreground/10 rounded-2xl">No logs for this area.</div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
