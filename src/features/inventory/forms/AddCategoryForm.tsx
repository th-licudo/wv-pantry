"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import { toast } from "sonner";
import { FormInput, FormNumberInput } from "@/components/ui/form-ui";
import {
  CategoryFormValues,
  CategorySchema,
} from "@/features/inventory/schema/CategorySchema";
import { addCategoryAction } from "@/features/inventory/server/addCategoryAction";

/* Sean Lester Benavides
Added Category Form */

interface ItemFormProps {
  onSuccessAction?: () => void;
}

export default function AddCategoryForm({ onSuccessAction }: ItemFormProps) {
  const form = useForm({
    resolver: zodResolver(CategorySchema),
    defaultValues: {
      name: "",
      threshold: 0,
    },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (data: CategoryFormValues): Promise<void> => {
    try {
      const result = await addCategoryAction(data);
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
      <div className="flex flex-col gap-4">
        <FormInput
          control={form.control}
          name="name"
          label="Category Name"
          placeholder="Enter item name"
          disabled={isSubmitting}
        />

        <FormNumberInput
          control={form.control}
          name="threshold"
          label="Threshold"
          placeholder="Enter threshold"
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
