import { getItems } from "@/actions/item-actions";
import { getCleaningLogs } from "@/actions/cleaning-actions";
import { verifySession } from "@/actions/auth-actions";
import { ItemTracker } from "@/components/items/ItemTracker";
import { CleaningTracker } from "@/components/cleaning/CleaningTracker";

// Force dynamic page rendering to always fetch latest DB data
export const dynamic = "force-dynamic";

export default async function Home() {
  const isAdmin = await verifySession();
  
  // Fetch data concurrently
  const [items, cleaningLogs] = await Promise.all([
    getItems(),
    getCleaningLogs()
  ]);

  return (
    <div className="container mx-auto px-4 py-8 space-y-16 max-w-7xl mb-16">
      <section className="mt-8 text-center md:text-left">
        <div className="mb-6">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-foreground">
            Home Management
          </h1>
          <p className="text-muted-foreground mt-2 text-lg lg:text-xl font-medium max-w-2xl">
            Track household purchases and cleaning duty history. Keep the house organized together.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-br from-card to-primary/5 rounded-[2.5rem] p-6 lg:p-10 shadow-sm border border-border/50">
        <ItemTracker items={items} isAdmin={isAdmin} />
      </section>

      <section className="bg-gradient-to-br from-card to-secondary/10 rounded-[2.5rem] p-6 lg:p-10 shadow-sm border border-border/50">
        <CleaningTracker logs={cleaningLogs} isAdmin={isAdmin} />
      </section>
    </div>
  );
}
