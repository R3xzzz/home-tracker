"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login, logout } from "@/actions/auth-actions";
import { User, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function AdminLoginDialog({ isAdmin }: { isAdmin: boolean }) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(password);
    setLoading(false);
    
    if (result.success) {
      toast.success("Admin logged in successfully!");
      setOpen(false);
      setPassword("");
      router.refresh(); // Refresh to update UI
    } else {
      toast.error(result.error);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    router.refresh();
  };

  if (isAdmin) {
    return (
      <Button variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={handleLogout}>
        <LogOut className="w-4 h-4 mr-2" /> Logout
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="rounded-full shadow-sm">
          <User className="w-4 h-4 mr-2" /> Admin Login
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rounded-3xl">
        <DialogHeader>
          <DialogTitle>Admin Access</DialogTitle>
          <DialogDescription>
            Enter the admin password to make changes to the tracker.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleLogin} className="flex gap-2">
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl bg-muted/50"
            disabled={loading}
          />
          <Button type="submit" disabled={loading} className="rounded-xl">
            {loading ? "..." : "Login"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
