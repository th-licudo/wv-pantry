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
import {
  FormCombobox,
  FormDate,
  FormInput,
  FormNumberInput,
} from "@/components/ui/form-ui";
import { useCategoriesContext } from "@/contexts/CategoryContext";

/* Sean Lester Benavides
Added Item Form */
interface ItemFormProps {
  onSuccessAction?: () => void;
}

export default function AddItemForm({ onSuccessAction }: ItemFormProps) {
  const { categories } = useCategoriesContext();
  const form = useForm({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      name: "",
      quantity: 0,
      category: "",
      expiration_date: undefined,
      threshold: 0,
    },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (data: ItemFormValues): Promise<void> => {
    try {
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
      <div className="grid gap-4 py-4">
        <FormInput
          control={form.control}
          name="name"
          label="Item Name"
          placeholder="Enter item name"
          disabled={isSubmitting}
        />

        <FormCombobox
          control={form.control}
          name="category"
          label="Category"
          placeholder="Select Category"
          options={categories.map((cat) => ({
            key: cat._id.toString(),
            label: cat.name,
          }))}
          disabled={isSubmitting}
        />

        <FormNumberInput
          control={form.control}
          name="quantity"
          label="Quantity"
          placeholder="Enter quantity"
          disabled={isSubmitting}
        />
        <FormNumberInput
          control={form.control}
          name="threshold"
          label="Threshold"
          placeholder="Enter threshold"
          disabled={isSubmitting}
        />

        <FormDate
          control={form.control}
          name="expiration_date"
          label="Expiration Date"
          placeholder="Select a date"
          disabled={isSubmitting}
        />
      </div>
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
