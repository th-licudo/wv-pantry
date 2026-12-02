import { Plus } from "lucide-react";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav className="bg-black p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div>
          <span className="text-white text-lg font-bold">
            WV Pantry
          </span>
        </div>
        <div className="flex gap-2 justify-end">
          <Button variant="secondary">
            <Plus />
            Add Item
          </Button>
          <Button variant="secondary">
            <Plus />
            Create Category
          </Button>
        </div>
      </div>
    </nav>
  );
}
