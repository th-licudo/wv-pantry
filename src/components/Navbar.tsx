import AddItemDialog from "@/features/inventory/forms/AddItemDialog";
import AddCategoryDialog from "@/features/inventory/forms/AddCategoryDialog";

// Tom Licudo - Created the Navbar of the app that includes the two main action buttons for adding item and category

/* Sean Lester Benavides 
   Imported AddItemDialog and AddCategoryDialog */

export default function Navbar() {
  return (
    <nav className="bg-black p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div>
          <span className="text-white text-2xl text-nowrap font-bold font-heading">
            Wellevate Pantry
          </span>
        </div>
        <div className="container mx-auto flex items-center justify-end">
          <div className="flex gap-2">
            <AddItemDialog />
            <AddCategoryDialog />
          </div>
        </div>
      </div>
    </nav>
  );
}
