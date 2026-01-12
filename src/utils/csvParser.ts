import { JewelryItem, JewelryCategory, CATEGORY_CONFIGS } from '@/types/jewelry';

export async function parseJewelryCSV(category: JewelryCategory): Promise<JewelryItem[]> {
  const config = CATEGORY_CONFIGS[category];
  
  try {
    const response = await fetch(`/${config.csvFile}`);
    
    if (!response.ok) {
      console.error(`Failed to fetch ${config.csvFile}: ${response.status} ${response.statusText}`);
      throw new Error(`Failed to load ${config.name} data: ${response.statusText}`);
    }
    
    const text = await response.text();
    
    if (!text || text.trim().length === 0) {
      console.error(`Empty response for ${config.csvFile}`);
      return [];
    }
    
    const lines = text.split('\n').filter(line => line.trim());
    if (lines.length === 0) {
      console.warn(`No data lines found in ${config.csvFile}`);
      return [];
    }

    // Parse CSV header and strip quotes from column names
    const rawHeaders = parseCSVLine(lines[0]);
    const headers = rawHeaders.map(h => h.replace(/^"|"$/g, '').trim());
    console.log(`Parsing ${category}: Found ${headers.length} columns:`, headers);
    console.log(`Looking for columns - Image: "${config.columns.image}", Name: "${config.columns.name}"`);
    
    // Find column indices (try both with and without quotes)
    const findColumnIndex = (columnName: string): number => {
      const index = headers.indexOf(columnName);
      if (index !== -1) return index;
      // Try with quotes
      return headers.indexOf(`"${columnName}"`);
    };
    
    const imageIndex = findColumnIndex(config.columns.image);
    const nameIndex = findColumnIndex(config.columns.name);
    const hrefIndex = config.columns.href ? findColumnIndex(config.columns.href) : -1;
    const oldPriceIndex = config.columns.oldPrice ? findColumnIndex(config.columns.oldPrice) : -1;
    const newPriceIndex = config.columns.newPrice ? findColumnIndex(config.columns.newPrice) : -1;

    if (imageIndex === -1 || nameIndex === -1) {
      console.error(`Missing required columns in ${config.csvFile}. Image index: ${imageIndex}, Name index: ${nameIndex}`);
      console.error(`Looking for: image="${config.columns.image}", name="${config.columns.name}"`);
      console.error(`Available columns:`, headers);
      throw new Error(`Invalid CSV format for ${config.name}: missing required columns`);
    }

    const items: JewelryItem[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = parseCSVLine(lines[i]);
      
      if (values.length <= Math.max(imageIndex, nameIndex)) {
        console.warn(`Skipping line ${i + 1}: insufficient columns`);
        continue;
      }

      const imageUrl = values[imageIndex]?.replace(/^"|"$/g, '').trim() || '';
      const name = values[nameIndex]?.replace(/^"|"$/g, '').trim() || '';
      const href = hrefIndex >= 0 ? values[hrefIndex]?.replace(/^"|"$/g, '').trim() : undefined;
      const oldPrice = oldPriceIndex >= 0 ? values[oldPriceIndex]?.replace(/^"|"$/g, '').trim() : undefined;
      const newPrice = newPriceIndex >= 0 ? values[newPriceIndex]?.replace(/^"|"$/g, '').trim() : undefined;

      if (!imageUrl || !name) {
        console.warn(`Skipping line ${i + 1}: missing image or name`);
        continue;
      }

      items.push({
        id: `${category}-${i}`,
        category,
        imageUrl,
        name,
        href,
        oldPrice,
        newPrice,
      });
    }

    console.log(`Successfully parsed ${items.length} items from ${config.csvFile}`);
    return items;
  } catch (error) {
    console.error(`Error parsing ${config.csvFile}:`, error);
    throw error;
  }
}

function parseCSVLine(line: string): string[] {
  const values: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        current += '"';
        i++; // Skip next quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      values.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  values.push(current);
  return values;
}

