import { z } from "zod";

/* Sean Lester Benavides
  Created Category Schema for form validation
*/
export const CategorySchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  threshold: z.number().min(1, { message: "Quantity must be at least 1" }),
});

export type CategoryFormValues = z.infer<typeof CategorySchema>;
