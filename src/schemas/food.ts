import { z } from 'zod';

export const FoodItemSchema = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  category: z.string().optional(),
  tags: z.string().optional(),
  image: z.string().optional(),
  description: z.string().optional(),
  date: z.string().optional(),
}).passthrough();

export type FoodItem = z.infer<typeof FoodItemSchema>;

export function validateFoodItems(data: unknown[]): FoodItem[] {
  const validatedItems: FoodItem[] = [];
  
  for (const item of data) {
    try {
      const validated = FoodItemSchema.parse(item);
      validatedItems.push(validated);
    } catch (error) {
      console.error('Food validation failed:', error);
    }
  }
  
  return validatedItems;
}