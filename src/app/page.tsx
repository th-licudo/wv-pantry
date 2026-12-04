import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { columns } from "@/features/inventory/columns";
import { DataTable } from "@/features/inventory/data-table";
import { getGroceryItems, getItems } from "@/lib/db/dal/items/get/getItems";

export default async function DemoPage() {
  // Tom Licudo - added the get server actions for fetching items
  const items = await getItems();
  const groceryItems = await getGroceryItems();

  // Tom Licudo - Created the tabs layout for general and groceries table
  
  return (
    <div className="container mx-auto py-10">
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="groceries">Groceries</TabsTrigger>
        </TabsList>
        <TabsContent value="general">
          <DataTable columns={columns} data={items} />
        </TabsContent>
        <TabsContent value="groceries">
          <DataTable columns={columns} data={groceryItems} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
