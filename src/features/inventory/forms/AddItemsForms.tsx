"use client";

import {
  ItemFormValues,
  ItemSchema,
} from "@/features/inventory/schema/ItemSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import { addItemAction } from "@/features/inventory/server/addItemAction";
import { toast } from "sonner";

interface ItemFormProps {
  onSuccessAction?: () => void;
}

export default function AddItemsForms({ onSuccessAction }: ItemFormProps) {
  const form = useForm({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      name: "",
      quantity: 0,
      category: "",
      expiration_date: undefined,
    },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (data: ItemFormValues): Promise<void> => {
    try {
      console.log("Pressed submit");
      const result = await addItemAction(data);
      if (result.success) {
        toast.success(result.message);
        onSuccessAction?.();
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to add item");
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div></div>
      <div className="mt-6 flex w-full items-center justify-end gap-2">
        <Button type="button" onClick={onSuccessAction} disabled={isSubmitting}>
          Close
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Loader2Icon /> : "Submit"}
        </Button>
      </div>
    </form>
  );
}
