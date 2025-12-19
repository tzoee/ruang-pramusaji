import type { SearchableItem } from '../data/navigation';

/**
 * Filter pages by search query (case-insensitive title matching)
 * @param pages - Array of searchable items
 * @param query - Search query string
 * @returns Filtered array of matching items
 */
export function filterPagesByQuery(pages: SearchableItem[], query: string): SearchableItem[] {
  if (!query || !query.trim()) {
    return [];
  }

  const lowerQuery = query.toLowerCase().trim();
  
  return pages.filter(page => 
    page.title.toLowerCase().includes(lowerQuery)
  );
}
