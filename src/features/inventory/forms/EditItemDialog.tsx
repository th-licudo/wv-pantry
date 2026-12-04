"use client";

// Tom Licudo - Created the edit item dialog for editing items

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { ItemModel } from "../../../../types/db/item.db-model";
import EditItemForm from "./EditItemForm";

export default function EditItemDialog({ data }: { data: ItemModel }) {
  const [open, setOpen] = useState(false);


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="secondary">
            <Pencil />
          </Button>
        }
      />
      <DialogContent className="max-h-[98%]">
        <DialogHeader>
          <DialogTitle>Edit Item</DialogTitle>
        </DialogHeader>

        <EditItemForm data={data} onSuccessAction={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
