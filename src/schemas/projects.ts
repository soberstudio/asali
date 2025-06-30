import { z } from 'zod';

// Very permissive schema for debugging
export const ProjectItemSchema = z.object({
  // Make everything optional and string-based for now
  Id: z.string().optional(),
  name: z.string().optional(),
  url: z.string().optional(),
  featuredImage: z.string().optional(),
  gallery: z.string().optional(),
  date: z.string().optional(),
  projectStatus: z.string().optional(),
  industry: z.string().optional(),
  buildingType: z.string().optional(),
  numberOfUnits: z.union([z.string(), z.number()]).optional(),
  country: z.string().optional(),
  region: z.string().optional(), 
  city: z.string().optional(),
  duration: z.string().optional(),
  workforce: z.union([z.string(), z.number()]).optional(),
  groundFloor: z.string().optional(),
  structureCoverageArea: z.string().optional(),
  roofArea: z.string().optional(),
  website: z.string().optional(),
  photoCredit: z.string().optional(),
  design: z.string().optional(),
  gmapsUrl: z.string().optional()
}).passthrough(); // Allow extra fields

// TYPE EXPORT
export type ProjectItem = z.infer<typeof ProjectItemSchema>;

// VALIDATION HELPERS
export function validateProjectItem(data: unknown): ProjectItem | null {
  try {
    const result = ProjectItemSchema.parse(data);
    console.log('Successfully validated item:', result);
    return result;
  } catch (error) {
    console.error('Validation failed for item:', data);
    console.error('Validation error:', error);
    return null;
  }
}

export function validateProjectItems(data: unknown[]): ProjectItem[] {
  console.log(`Validating ${data.length} items...`);
  const validatedItems: ProjectItem[] = [];
  
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    console.log(`Validating item ${i + 1}:`, item);
    
    try {
      const validated = ProjectItemSchema.parse(item);
      validatedItems.push(validated);
      console.log(`Item ${i + 1} validated successfully`);
    } catch (error) {
      console.error(`Item ${i + 1} validation failed:`, error);
      console.error('Failed item data:', item);
    }
  }
  
  console.log(`Validation complete: ${validatedItems.length}/${data.length} items valid`);
  return validatedItems;
}