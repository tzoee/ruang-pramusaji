# Implementation Plan

- [x] 1. Initialize Astro project and configure base setup




  - [ ] 1.1 Create Astro project with TypeScript support
    - Initialize with `npm create astro@latest`


    - Configure TypeScript strict mode
    - _Requirements: 11.2, 11.3_


  - [x] 1.2 Set up CSS variables and global styles

    - Create `src/styles/global.css` with theme variables (red/yellow/white)
    - Configure Inter font from Google Fonts
    - _Requirements: 1.1, 1.3_




  - [ ] 1.3 Create placeholder logo.svg in public folder
    - Simple SVG placeholder

    - _Requirements: 1.4, 1.5_



  - [x] 1.4 Set up testing framework (Vitest + fast-check)


    - Install vitest, @testing-library/dom, fast-check
    - Configure vitest.config.ts


    - _Requirements: Testing Strategy_




- [-] 2. Implement core layout and navigation components


  - [-] 2.1 Create BaseLayout component

    - HTML wrapper with meta tags, global styles
    - Slot for page content
    - _Requirements: 11.1_
  - [ ] 2.2 Create Logo component with fallback
    - Display logo.svg if exists, fallback to icon + text
    - _Requirements: 1.4, 1.5_


  - [x] 2.3 Create WhatsAppButton component

    - Reusable button with correct WA link format
    - _Requirements: 2.1, 2.2, 2.3_
  - [x] 2.4 Create Header component

    - Sticky header with logo, nav, search, WA button
    - Mobile hamburger menu
    - _Requirements: 1.2, 2.2, 9.1, 13.2_

  - [ ] 2.5 Create Footer component
    - Copyright with current year, WA contact button

    - _Requirements: 12.1, 12.2_
  - [ ] 2.6 Create Breadcrumb component
    - Dynamic breadcrumb based on current path
    - _Requirements: 8.2, 8.3_
  - [x] 2.7 Create Sidebar component for category navigation

    - Sub-navigation links for Pendahuluan/Pengenalan

    - _Requirements: 8.1_
  - [ ] 2.8 Create CategoryLayout component
    - Layout with sidebar for category pages

    - _Requirements: 8.1_
  - [x]* 2.9 Write property test for WhatsApp URL format



    - **Property 1: WhatsApp URL Format Consistency**


    - **Validates: Requirements 2.1**

  - [x]* 2.10 Write property test for Breadcrumb path accuracy

    - **Property 3: Breadcrumb Path Accuracy**


    - **Validates: Requirements 8.2**







- [-] 3. Implement utility functions

  - [ ] 3.1 Create URL builder utilities
    - `buildWhatsAppUrl(message: string)` function
    - `buildDriveViewUrl(fileId: string)` function




    - `buildDriveDownloadUrl(fileId: string)` function


    - _Requirements: 2.1, 6.3, 6.4_
  - [x] 3.2 Create search utility


    - `filterPagesByQuery(pages, query)` function




    - Case-insensitive title matching


    - _Requirements: 9.2_
  - [x] 3.3 Create breadcrumb path generator




    - `generateBreadcrumbs(pathname)` function
    - _Requirements: 8.2_

  - [-] 3.4 Create navigation data

    - Define all routes with titles for search and nav
    - _Requirements: 3.2, 8.1, 9.2_
  - [ ]* 3.5 Write property test for search filtering
    - **Property 4: Search Results Relevance**



    - **Validates: Requirements 9.2**




- [x] 4. Implement SearchBar component

  - [ ] 4.1 Create SearchBar component
    - Client-side search input with results dropdown



    - Filter from navigation data


    - _Requirements: 9.1, 9.2, 9.3_








- [ ] 5. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Create content structure and markdown files
  - [x] 6.1 Set up content collections config


    - Configure Astro content collections for pendahuluan and pengenalan
    - _Requirements: 4.1-4.6, 5.1-5.5_
  - [ ] 6.2 Create Pendahuluan markdown content files
    - pengertian-pramusaji.md, pakaian-kerja.md, pengambilan-gaji.md, syarat-pramusaji.md, tanya-via-wa.md
    - Placeholder content with proper frontmatter
    - _Requirements: 4.2, 4.3, 4.4, 4.5, 4.6_
  - [ ] 6.3 Create Pengenalan markdown content files
    - alat-alat.md (with actual content), sub-2.md, sub-3.md, sub-4.md
    - _Requirements: 5.2, 5.3, 5.4, 5.5_
  - [ ] 6.4 Create videos.json data file
    - Sample video entries with driveFileId
    - _Requirements: 6.1_

- [ ] 7. Implement Home page
  - [ ] 7.1 Create CategoryCard component
    - Card for category navigation on home
    - _Requirements: 3.2_
  - [ ] 7.2 Create Home page (index.astro)
    - Welcome section, category cards
    - _Requirements: 3.1, 3.2, 3.3_
  - [ ]* 7.3 Write property test for SEO meta tags
    - **Property 5: SEO Meta Tags Presence**
    - **Validates: Requirements 11.1**

- [ ] 8. Implement Pendahuluan pages
  - [ ] 8.1 Create Pendahuluan category index page
    - Overview with links to subpages
    - _Requirements: 4.1_
  - [ ] 8.2 Create Pendahuluan subpages
    - pengertian-pramusaji, pakaian-kerja, pengambilan-gaji, syarat-pramusaji
    - Use CategoryLayout with sidebar
    - _Requirements: 4.2, 4.3, 4.4, 4.5_
  - [ ] 8.3 Create Tanya via WA page
    - Dedicated WhatsApp contact page
    - _Requirements: 2.4, 4.6_

- [ ] 9. Implement Pengenalan pages
  - [ ] 9.1 Create Pengenalan category index page
    - Overview with links to subpages
    - _Requirements: 5.1_
  - [ ] 9.2 Create Pengenalan subpages
    - alat-alat (with content), sub-2, sub-3, sub-4 (placeholders)
    - Use CategoryLayout with sidebar
    - _Requirements: 5.2, 5.3, 5.4, 5.5_

- [ ] 10. Implement Video Tutorial page
  - [ ] 10.1 Create VideoCard component
    - Display title, description, Buka/Download buttons
    - Conditional Download button based on isDownloadable
    - _Requirements: 6.2, 6.3, 6.4_
  - [ ] 10.2 Create Video Tutorial page
    - Load videos from JSON, display cards
    - Privacy note about Google account access
    - _Requirements: 6.1, 6.5_
  - [ ]* 10.3 Write property test for VideoCard rendering
    - **Property 2: Video Card Rendering Completeness**
    - **Validates: Requirements 6.2, 6.3, 6.4**

- [ ] 11. Implement Pendaftaran form
  - [ ] 11.1 Create Pendaftaran page with Netlify form
    - Form with name="pendaftaran-pramusaji", data-netlify="true"
    - Honeypot field, Nama and No WhatsApp fields
    - _Requirements: 7.1, 7.2, 7.3, 7.4_
  - [ ] 11.2 Create success page
    - Confirmation message after form submission
    - _Requirements: 7.5_

- [ ] 12. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 13. Set up Decap CMS
  - [ ] 13.1 Create admin/index.html for Decap CMS
    - Include Decap CMS scripts
    - _Requirements: 10.1_
  - [ ] 13.2 Create admin/config.yml
    - Configure collections for Pendahuluan, Pengenalan, Videos
    - _Requirements: 10.2_

- [ ] 14. Configure Netlify deployment
  - [ ] 14.1 Create netlify.toml configuration
    - Build command, publish directory, redirects
    - _Requirements: 11.3_
  - [ ] 14.2 Create comprehensive README.md
    - Local development instructions
    - Netlify deployment guide
    - Content editing guide (Markdown + Decap)
    - Video addition guide
    - Google Sheets integration guide
    - _Requirements: All_

- [ ] 15. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
