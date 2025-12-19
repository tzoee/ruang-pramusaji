import { getNavByPath, getParentCategory } from '../data/navigation';

export interface BreadcrumbItem {
  label: string;
  href: string;
  isCurrentPage?: boolean;
}

/**
 * Generate breadcrumb items from a pathname
 * @param pathname - Current page pathname (e.g., '/pendahuluan/pakaian-kerja')
 * @returns Array of breadcrumb items
 */
export function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: 'Home', href: '/' }
  ];

  // Home page - just return Home
  if (pathname === '/') {
    items[0].isCurrentPage = true;
    return items;
  }

  // Get parent category if exists
  const parentCategory = getParentCategory(pathname);
  if (parentCategory) {
    items.push({
      label: parentCategory.label,
      href: parentCategory.href
    });
  }

  // Get current page
  const currentNav = getNavByPath(pathname);
  if (currentNav) {
    items.push({
      label: currentNav.label,
      href: currentNav.href,
      isCurrentPage: true
    });
  } else {
    // Fallback: parse pathname
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0) {
      const lastSegment = segments[segments.length - 1];
      const label = lastSegment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      items.push({
        label,
        href: pathname,
        isCurrentPage: true
      });
    }
  }

  return items;
}
