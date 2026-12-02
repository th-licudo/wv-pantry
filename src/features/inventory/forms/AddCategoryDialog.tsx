"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AddCategoryForm from "@/features/inventory/forms/AddCategoryForm";
import { Plus } from "lucide-react";
import { useState } from "react";

/* Sean Lester Benavides
Added Category Dialog */

export default function AddCategoryDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="secondary">
          <Plus />
          Add Category
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[98%] sm:max-w-2/3">
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
        </DialogHeader>

        <AddCategoryForm onSuccessAction={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
