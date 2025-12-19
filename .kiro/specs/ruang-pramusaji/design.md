# Design Document

## Overview

Website "Ruang Pramusaji" adalah static site untuk onboarding pramusaji baru. Dibangun menggunakan **Astro** sebagai framework SSG karena:
- Performa optimal (zero JS by default)
- Routing berbasis file yang bersih
- Support Markdown content native
- Mudah deploy ke Netlify
- Integrasi Decap CMS yang straightforward

Website menggunakan pendekatan mobile-first dengan CSS variables untuk theming konsisten.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Netlify CDN                          │
├─────────────────────────────────────────────────────────────┤
│                     Static HTML/CSS/JS                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Astro     │  │  Markdown   │  │     Decap CMS       │ │
│  │   Pages     │  │  Content    │  │   (Git-based)       │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Netlify Forms + Webhook                 │   │
│  │                    ↓                                 │   │
│  │              Google Sheets (via Apps Script)         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### Layout Components

```
src/
├── layouts/
│   ├── BaseLayout.astro      # HTML wrapper, meta tags, global styles
│   └── CategoryLayout.astro  # Layout dengan sidebar untuk category pages
├── components/
│   ├── Header.astro          # Sticky header + logo + nav + search + WA button
│   ├── Footer.astro          # Copyright + WA contact
│   ├── Sidebar.astro         # Sub-navigation untuk category
│   ├── Breadcrumb.astro      # Navigasi breadcrumb
│   ├── SearchBar.astro       # Client-side search
│   ├── VideoCard.astro       # Card untuk video tutorial
│   ├── CategoryCard.astro    # Card untuk navigasi kategori di home
│   ├── WhatsAppButton.astro  # Reusable WA CTA button
│   └── Logo.astro            # Logo dengan fallback
```

### Page Structure

```
src/pages/
├── index.astro                    # Home
├── pendahuluan/
│   ├── index.astro                # Category overview
│   ├── pengertian-pramusaji.astro
│   ├── pakaian-kerja.astro
│   ├── pengambilan-gaji.astro
│   ├── syarat-pramusaji.astro
│   └── tanya-via-wa.astro
├── pengenalan/
│   ├── index.astro                # Category overview
│   ├── alat-alat.astro
│   ├── sub-2.astro
│   ├── sub-3.astro
│   └── sub-4.astro
├── video-tutorial.astro
├── pendaftaran.astro
├── sukses.astro                   # Form success page
└── admin/
    └── index.html                 # Decap CMS
```

### Content Structure

```
src/content/
├── pendahuluan/
│   ├── pengertian-pramusaji.md
│   ├── pakaian-kerja.md
│   ├── pengambilan-gaji.md
│   ├── syarat-pramusaji.md
│   └── tanya-via-wa.md
├── pengenalan/
│   ├── alat-alat.md
│   ├── sub-2.md
│   ├── sub-3.md
│   └── sub-4.md
└── videos.json                    # Video tutorial data
```

### Component Interfaces

#### Header Component
```typescript
interface HeaderProps {
  currentPath: string;
}
// Displays: Logo, main nav, search bar, WA button
// Behavior: Sticky on scroll, mobile hamburger menu
```

#### Sidebar Component
```typescript
interface SidebarProps {
  category: 'pendahuluan' | 'pengenalan';
  currentSlug: string;
}
// Displays: List of subpages in category
// Behavior: Highlights current page
```

#### Breadcrumb Component
```typescript
interface BreadcrumbProps {
  items: Array<{ label: string; href: string }>;
}
// Displays: Home > Category > Page
```

#### VideoCard Component
```typescript
interface VideoCardProps {
  title: string;
  description: string;
  driveFileId: string;
  category?: string;
  isDownloadable: boolean;
}
// Displays: Title, description, Buka button, Download button (conditional)
```

#### SearchBar Component
```typescript
interface SearchResult {
  title: string;
  href: string;
  category?: string;
}
// Behavior: Client-side filtering of predefined routes
```

## Data Models

### Video Tutorial Schema
```typescript
interface Video {
  title: string;
  description: string;
  driveFileId: string;
  category?: string;
  isDownloadable: boolean;
}

// videos.json structure
interface VideosData {
  videos: Video[];
}
```

### Content Frontmatter Schema
```typescript
// Markdown frontmatter for content pages
interface ContentFrontmatter {
  title: string;
  description: string;
  order?: number;  // For sorting in navigation
}
```

### Navigation Data
```typescript
interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// Predefined navigation structure
const navigation: NavItem[] = [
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
    ]
  },
  // ... etc
];
```

### Form Data Schema
```typescript
interface PendaftaranForm {
  nama: string;
  noWhatsapp: string;
  // Additional fields can be added by user
}
```

## CSS Theme Variables

```css
:root {
  /* Colors */
  --color-primary: #DC2626;      /* Red - CTA, headers */
  --color-accent: #FBBF24;       /* Yellow - badges, hover */
  --color-background: #FFFFFF;   /* White - main bg */
  --color-text: #1F2937;         /* Dark gray - body text */
  --color-text-light: #6B7280;   /* Light gray - secondary text */
  --color-border: #E5E7EB;       /* Border color */
  
  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 3rem;
  
  /* Border Radius */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-2xl: 1rem;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  
  /* Typography */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
}
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: WhatsApp URL Format Consistency

*For any* WhatsApp button rendered in the application, the href attribute SHALL follow the format `https://wa.me/6281617289303?text={encoded_message}` where the phone number is always 6281617289303 and the message is URL-encoded.

**Validates: Requirements 2.1**

### Property 2: Video Card Rendering Completeness

*For any* video object with title, description, and driveFileId, the rendered VideoCard component SHALL:
- Display the title text
- Display the description text
- Include a "Buka" link with href `https://drive.google.com/file/d/{driveFileId}/view`
- Include a "Download" link with href `https://drive.google.com/uc?export=download&id={driveFileId}` if and only if isDownloadable is true

**Validates: Requirements 6.2, 6.3, 6.4**

### Property 3: Breadcrumb Path Accuracy

*For any* page in the site hierarchy, the breadcrumb component SHALL display path segments that:
- Start with "Home" linking to "/"
- Include the category name linking to the category index (if applicable)
- End with the current page title (non-linked)
- Each segment's href correctly navigates to the corresponding page

**Validates: Requirements 8.2**

### Property 4: Search Results Relevance

*For any* search query string, the search results SHALL only include pages where the page title contains the query string (case-insensitive match).

**Validates: Requirements 9.2**

### Property 5: SEO Meta Tags Presence

*For any* page rendered by the application, the HTML head SHALL contain:
- A `<title>` tag with non-empty content
- A `<meta name="description">` tag with non-empty content attribute

**Validates: Requirements 11.1**

## Error Handling

### Content Loading Errors
- If Markdown content file is missing, display a user-friendly "Konten belum tersedia" message
- If videos.json fails to parse, display empty state with message "Video belum tersedia"

### Logo Fallback
- If logo.svg fails to load (404 or error), display fallback icon + text "Ruang Pramusaji"
- Use `onerror` handler on img element to trigger fallback

### Form Submission
- Display loading state during form submission
- On Netlify Forms error, show user-friendly error message
- Validate required fields client-side before submission

### Search
- Empty search query shows no results (not all pages)
- No matches found displays "Tidak ada hasil untuk '{query}'"

## Testing Strategy

### Unit Testing Framework
- **Vitest** for unit tests (fast, Vite-native)
- Test individual components in isolation
- Test utility functions (URL builders, search filtering)

### Property-Based Testing Framework
- **fast-check** for property-based tests
- Minimum 100 iterations per property test
- Each property test tagged with: `**Feature: ruang-pramusaji, Property {number}: {property_text}**`

### Test Categories

#### Unit Tests
1. Component rendering tests (Header, Footer, Sidebar, Breadcrumb, VideoCard)
2. WhatsApp URL builder function
3. Google Drive URL builder functions
4. Search filter function
5. Breadcrumb path generator

#### Property-Based Tests
1. **Property 1**: Generate random messages, verify WA URL format
2. **Property 2**: Generate random video objects, verify card contains all required elements
3. **Property 3**: Generate random page paths, verify breadcrumb accuracy
4. **Property 4**: Generate random queries and page lists, verify search relevance
5. **Property 5**: Generate page renders, verify meta tags presence

### Integration Tests
- Full page render tests for each route
- Navigation flow tests
- Form submission flow (mocked Netlify endpoint)

### Test File Structure
```
src/
├── components/
│   ├── Header.astro
│   └── Header.test.ts
├── utils/
│   ├── urls.ts
│   ├── urls.test.ts
│   ├── search.ts
│   └── search.test.ts
tests/
├── properties/
│   ├── whatsapp-url.property.test.ts
│   ├── video-card.property.test.ts
│   ├── breadcrumb.property.test.ts
│   ├── search.property.test.ts
│   └── seo-meta.property.test.ts
└── integration/
    └── pages.test.ts
```
