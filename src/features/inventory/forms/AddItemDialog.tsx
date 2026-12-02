"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AddItemsForm from "@/features/inventory/forms/AddItemForm";
import { Plus } from "lucide-react";
import { useState } from "react";

/* Sean Lester Benavides
Added Item Dialog */

export default function AddItemDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="secondary">
            <Plus />
            Add Item
          </Button>
        }
      />
      <DialogContent className="max-h-[98%] sm:max-w-2/3">
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
        </DialogHeader>

        <AddItemsForm onSuccessAction={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
