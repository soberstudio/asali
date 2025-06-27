const SHEET_ID = '1bxwt_e87A8FdrhyVjhIF_qE7oo4eHN0l2xkG1CCEVQ8';
const RANGE = 'Sheet1!A1:Z100'; // Adjust as needed
const API_KEY = 'AIzaSyDeqrH18TstKSjAz01jRCLQjwsFnmCKeOg'; 

export async function fetchSheetData() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
  const res = await fetch(url);
  const json = await res.json();
  if (!json.values || json.values.length === 0) return [];

  const [headers, ...rows] = json.values;

  return rows.map(row => {
    const obj = Object.fromEntries(headers.map((h, i) => [h.trim(), (row[i] || '').trim()]));
    // Split gallery into array if not empty
    if (typeof obj.gallery === 'string' && obj.gallery.trim() !== '') {
      obj.gallery = obj.gallery
        .split(',')
        .map(url => url.trim())
        .filter(Boolean);
    } else {
      obj.gallery = [];
    }
    return obj;
  });
}
