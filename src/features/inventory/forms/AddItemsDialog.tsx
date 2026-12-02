"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AddItemsForms from "@/features/inventory/forms/AddItemsForms";
import { Plus } from "lucide-react";
import { useState } from "react";

export default function AddItemsDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="secondary">
          <Plus />
          Add Item
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[98%] sm:max-w-2/3">
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
        </DialogHeader>

        <AddItemsForms onSuccessAction={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
