import { verifySession } from "@/actions/auth-actions";
import { AdminLoginDialog } from "@/components/auth/AdminLoginDialog";
import { Home } from "lucide-react";

export async function Header() {
  const isAdmin = await verifySession();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary font-bold text-xl">
          <Home className="w-6 h-6" />
          <span>HomeTracker</span>
        </div>
        <AdminLoginDialog isAdmin={isAdmin} />
      </div>
    </header>
  );
}
