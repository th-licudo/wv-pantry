import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import AddItemsDialog from "@/features/inventory/forms/AddItemsDialog";

export default function Navbar() {
  return (
    <nav className="bg-black p-4">
      <div className="container mx-auto flex items-center justify-end">
        <div className="flex gap-2">
          <AddItemsDialog />
          <Button variant="secondary">
            <Plus />
            Create Category
          </Button>
        </div>
      </div>
    </nav>
  );
}
