import { z } from 'zod';

// BLOG POST SCHEMA
export const BlogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  pubDate: z.date(),
  author: z.string().optional(),
  image: z.object({
    url: z.string().url(),
    alt: z.string().optional()
  }).optional(),
  draft: z.boolean().optional().default(false)
});

// FOOD ITEM SCHEMA
export const FoodItemSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
  desc: z.string().optional(),
  description: z.string().optional(),
  category: z.string().optional(),
  tags: z.union([
    z.array(z.string()),
    z.string().transform(str => str.split(',').map(tag => tag.trim()))
  ]).optional(),
  date: z.string().or(z.date()).optional(),
  featuredImage: z.string().url().optional(),
  image: z.string().url().optional(),
  gallery: z.array(z.string().url()).optional(),
  cookTime: z.string().optional(),
  'cook time': z.string().optional(),
  difficulty: z.string().optional(),
  servings: z.union([z.string(), z.number()]).optional(),
  cuisine: z.string().optional()
});

// TYPE EXPORTS
export type BlogPost = z.infer<typeof BlogPostSchema>;
export type FoodItem = z.infer<typeof FoodItemSchema>;

// VALIDATION HELPERS
export function validateFoodItem(data: unknown): FoodItem | null {
  try {
    return FoodItemSchema.parse(data);
  } catch (error) {
    console.warn('Invalid food item data:', error);
    return null;
  }
}

export function validateFoodItems(data: unknown[]): FoodItem[] {
  return data
    .map(validateFoodItem)
    .filter((item): item is FoodItem => item !== null);
}