import { validateProjectItems } from '../schemas/projects.ts';

const SHEET_ID = '1bxwt_e87A8FdrhyVjhIF_qE7oo4eHN0l2xkG1CCEVQ8';
const RANGE = 'Sheet2!A1:Z100';
const API_KEY = 'AIzaSyDeqrH18TstKSjAz01jRCLQjwsFnmCKeOg'; 

// Lightweight function for projects list page
export async function fetchProjectsList() {
  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
    
    const res = await fetch(url);
    
    if (!res.ok) {
      throw new Error(`Google Sheets API error: ${res.status}`);
    }
    
    const json = await res.json();
    
    if (!json.values || json.values.length === 0) {
      return [];
    }

    const [headers, ...rows] = json.values;

    // Only get essential fields for listing page
    const projectsList = rows.map(row => {
      const obj = Object.fromEntries(headers.map((h, i) => [h.trim(), (row[i] || '').trim()]));
      
      // Return only essential data for listing
      return {
        Id: obj.Id,
        name: obj.name,
        url: obj.url,
        featuredImage: obj.featuredImage === '' ? undefined : obj.featuredImage,
        buildingType: obj.buildingType,
        industry: obj.industry,
        city: obj.city,
        region: obj.region,
        date: obj.date,
        groundFloor: obj.groundFloor,
        // Don't load gallery data here
      };
    }).filter(project => project.name); // Filter out empty rows
    
    return projectsList;
    
  } catch (error) {
    console.error('Error in fetchProjectsList:', error);
    return [];
  }
}

// Full function for individual project pages (includes gallery)
export async function fetchProjectsData() {
  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
    
    const res = await fetch(url);
    
    if (!res.ok) {
      throw new Error(`Google Sheets API error: ${res.status}`);
    }
    
    const json = await res.json();
    
    if (!json.values || json.values.length === 0) {
      return [];
    }

    const [headers, ...rows] = json.values;

    const rawProjectItems = rows.map(row => {
      const obj = Object.fromEntries(headers.map((h, i) => [h.trim(), (row[i] || '').trim()]));
      
      // Clean up URL fields
      if (obj.featuredImage === '') obj.featuredImage = undefined;
      if (obj.website === '') obj.website = undefined;
      if (obj.gmapsUrl === '') obj.gmapsUrl = undefined;
      
      // Convert numeric fields
      if (obj.numberOfUnits && !isNaN(obj.numberOfUnits)) {
        obj.numberOfUnits = parseInt(obj.numberOfUnits);
      }
      
      if (obj.workforce && !isNaN(obj.workforce)) {
        obj.workforce = parseInt(obj.workforce);
      }
      
      return obj;
    });
    
    const validatedData = validateProjectItems(rawProjectItems);
    
    return validatedData;
    
  } catch (error) {
    console.error('Error in fetchProjectsData:', error);
    return [];
  }
}

// Function to get a single project by ID/URL (for [slug] pages)
export async function fetchSingleProject(projectId) {
  try {
    const allProjects = await fetchProjectsData();
    const project = allProjects.find(p => 
      p.url === projectId || 
      p.Id === projectId ||
      p.name?.toLowerCase().replace(/\s+/g, '-') === projectId
    );
    
    return project || null;
    
  } catch (error) {
    console.error('Error in fetchSingleProject:', error);
    return null;
  }
}