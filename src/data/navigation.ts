export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface SearchableItem {
  title: string;
  href: string;
  category?: string;
}

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Pendahuluan',
    href: '/pendahuluan',
    children: [
      { label: 'Pengertian Pramusaji', href: '/pendahuluan/pengertian-pramusaji' },
      { label: 'Pakaian Kerja', href: '/pendahuluan/pakaian-kerja' },
      { label: 'Pengambilan Gaji', href: '/pendahuluan/pengambilan-gaji' },
      { label: 'Syarat Pramusaji', href: '/pendahuluan/syarat-pramusaji' },
      { label: 'Tanya via WA', href: '/pendahuluan/tanya-via-wa' },
    ],
  },
  {
    label: 'Pengenalan',
    href: '/pengenalan',
    children: [
      { label: 'Alat-alat', href: '/pengenalan/alat-alat' },
      { label: 'Sub 2', href: '/pengenalan/sub-2' },
      { label: 'Sub 3', href: '/pengenalan/sub-3' },
      { label: 'Sub 4', href: '/pengenalan/sub-4' },
    ],
  },
  { label: 'Video Tutorial', href: '/video-tutorial' },
  { label: 'Pendaftaran', href: '/pendaftaran' },
];

/**
 * Flatten navigation for search
 */
export function getSearchableItems(): SearchableItem[] {
  const items: SearchableItem[] = [];

  for (const nav of navigation) {
    items.push({ title: nav.label, href: nav.href });

    if (nav.children) {
      for (const child of nav.children) {
        items.push({
          title: child.label,
          href: child.href,
          category: nav.label,
        });
      }
    }
  }

  return items;
}

/**
 * Get navigation item by path
 */
export function getNavByPath(path: string): NavItem | undefined {
  for (const nav of navigation) {
    if (nav.href === path) return nav;
    if (nav.children) {
      for (const child of nav.children) {
        if (child.href === path) return child;
      }
    }
  }
  return undefined;
}

/**
 * Get parent category for a path
 */
export function getParentCategory(path: string): NavItem | undefined {
  for (const nav of navigation) {
    if (nav.children) {
      for (const child of nav.children) {
        if (child.href === path) return nav;
      }
    }
  }
  return undefined;
}
