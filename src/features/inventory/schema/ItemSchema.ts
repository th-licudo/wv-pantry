import { z } from "zod";

/* Sean Lester Benavides
  Created Item Schema for form validation
*/
export const ItemSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  quantity: z.number().min(1, { message: "Quantity must be at least 1" }),
  category: z.string().min(1, { message: "Category is required" }),
  expiration_date: z.date().optional(),
  threshold: z.number().min(1, { message: "Threshold must be at least 1" }),
});

// Tom Licudo - Created the Item Schema for form validation in editing item details

export const EditItemSchema = z.object({
  _id: z.string().min(1, { message: "Item ID is required" }),
  name: z.string().min(1, { message: "Name is required" }),
  quantity: z.number().min(1, { message: "Quantity must be at least 1" }),
  category: z.string().min(1, { message: "Category is required" }),
  expiration_date: z.date().optional(),
  threshold: z.number().min(1, { message: "Threshold must be at least 1" }),
});

export type ItemFormValues = z.infer<typeof ItemSchema>;
export type EditItemFormValues = z.infer<typeof EditItemSchema>;
