import { validateProjectItems } from '../schemas/index.ts';

const SHEET_ID = 'YOUR_PROJECTS_SHEET_ID'; // Replace with your projects sheet ID
const RANGE = 'Sheet1!A1:Z100';
const API_KEY = 'AIzaSyDeqrH18TstKSjAz01jRCLQjwsFnmCKeOg'; // Same API key

export async function fetchProjectsData() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
  const res = await fetch(url);
  
  if (!res.ok) {
    throw new Error(`Google Sheets API error: ${res.status}`);
  }
  
  const json = await res.json();
  
  if (!json.values || json.values.length === 0) {
    throw new Error('No projects data found in Google Sheets');
  }

  const [headers, ...rows] = json.values;

  const rawProjectItems = rows.map(row => {
    const obj = Object.fromEntries(headers.map((h, i) => [h.trim(), (row[i] || '').trim()]));
    
    // Handle gallery images for projects (same logic as food)
    if (typeof obj.gallery === 'string' && obj.gallery.trim() !== '') {
      obj.gallery = obj.gallery
        .split(',')
        .map(url => url.trim())
        .filter(Boolean);
    } else {
      obj.gallery = [];
    }
    
    // Handle project links/URLs
    if (typeof obj.links === 'string' && obj.links.trim() !== '') {
      obj.links = obj.links
        .split(',')
        .map(link => link.trim())
        .filter(Boolean);
    } else {
      obj.links = [];
    }
    
    return obj;
  });

  const validatedData = validateProjectItems(rawProjectItems);
  
  if (validatedData.length === 0) {
    throw new Error('No valid project items after validation');
  }
  
  return validatedData;
}