# Requirements Document

## Introduction

Website onboarding dan informasi untuk tim baru pramusaji dengan nama "Ruang Pramusaji". Website ini berfungsi sebagai portal informasi lengkap bagi pramusaji baru, mencakup panduan kerja, video tutorial, dan form pendaftaran. Dibangun dengan pendekatan modern, mobile-first, dan siap deploy ke Netlify secara gratis.

## Glossary

- **Pramusaji**: Pelayan restoran/kafe yang melayani tamu
- **Ruang Pramusaji**: Nama situs web onboarding untuk pramusaji
- **Decap CMS**: Content Management System berbasis git untuk static site (sebelumnya Netlify CMS)
- **Hierarchical Navigation**: Struktur navigasi bertingkat dengan kategori dan subhalaman
- **WhatsApp CTA**: Tombol Call-to-Action yang mengarah ke WhatsApp
- **Breadcrumb**: Navigasi yang menunjukkan posisi halaman dalam hierarki
- **SSG**: Static Site Generation - teknik build website menjadi file HTML statis

## Requirements

### Requirement 1: Branding dan UI Theme

**User Story:** Sebagai pengunjung, saya ingin melihat tampilan website yang modern dan konsisten, sehingga saya merasa nyaman saat membaca informasi.

#### Acceptance Criteria

1. WHEN the website loads, THE System SHALL display a color theme using CSS variables with Red (#DC2626) as primary, Yellow (#FBBF24) as accent, and White (#FFFFFF) as background.
2. WHEN the user scrolls the page, THE System SHALL keep the header fixed at the top of the viewport (sticky header).
3. WHEN displaying content cards, THE System SHALL apply rounded corners (2xl/16px), subtle shadow, and adequate whitespace.
4. WHEN the logo file exists at public/logo.svg, THE System SHALL display the logo image in the header.
5. IF the logo file does not exist or fails to load, THEN THE System SHALL display a fallback icon with text "Ruang Pramusaji".

### Requirement 2: WhatsApp CTA Integration

**User Story:** Sebagai calon pramusaji, saya ingin bisa langsung menghubungi admin via WhatsApp, sehingga saya bisa bertanya tentang pekerjaan dengan mudah.

#### Acceptance Criteria

1. WHEN the user clicks the WhatsApp button, THE System SHALL open WhatsApp with number 6281617289303 and pre-filled message "Halo Admin, saya mau tanya soal kerja pramusaji."
2. WHEN displaying the header, THE System SHALL show a "Tanya via WhatsApp" button.
3. WHEN displaying the footer, THE System SHALL show a "Tanya via WhatsApp" button.
4. WHEN the user visits /pendahuluan/tanya-via-wa, THE System SHALL display a dedicated WhatsApp contact page with prominent CTA button.

### Requirement 3: Home Page

**User Story:** Sebagai pengunjung baru, saya ingin melihat ringkasan informasi dan navigasi cepat ke setiap kategori, sehingga saya bisa langsung menuju informasi yang saya butuhkan.

#### Acceptance Criteria

1. WHEN the user visits the home page (/), THE System SHALL display a welcome section with site description.
2. WHEN displaying the home page, THE System SHALL show quick navigation cards to Pendahuluan, Pengenalan, Video Tutorial, and Pendaftaran categories.
3. WHEN the user clicks a category card, THE System SHALL navigate to the corresponding category page.

### Requirement 4: Pendahuluan Category Pages

**User Story:** Sebagai pramusaji baru, saya ingin membaca informasi dasar tentang pekerjaan pramusaji, sehingga saya memahami apa yang diharapkan dari saya.

#### Acceptance Criteria

1. WHEN the user visits /pendahuluan, THE System SHALL display a category overview page with links to all subpages.
2. WHEN the user visits /pendahuluan/pengertian-pramusaji, THE System SHALL display content about pramusaji definition.
3. WHEN the user visits /pendahuluan/pakaian-kerja, THE System SHALL display content about work attire requirements.
4. WHEN the user visits /pendahuluan/pengambilan-gaji, THE System SHALL display content about salary collection procedures.
5. WHEN the user visits /pendahuluan/syarat-pramusaji, THE System SHALL display content about pramusaji requirements.
6. WHEN the user visits /pendahuluan/tanya-via-wa, THE System SHALL display WhatsApp contact information with CTA button.

### Requirement 5: Pengenalan Category Pages

**User Story:** Sebagai pramusaji baru, saya ingin mengenal alat-alat dan hal penting lainnya, sehingga saya siap bekerja.

#### Acceptance Criteria

1. WHEN the user visits /pengenalan, THE System SHALL display a category overview page with links to all subpages.
2. WHEN the user visits /pengenalan/alat-alat, THE System SHALL display a list of pramusaji tools and equipment.
3. WHEN the user visits /pengenalan/sub-2, THE System SHALL display placeholder content indicating "akan diisi".
4. WHEN the user visits /pengenalan/sub-3, THE System SHALL display placeholder content indicating "akan diisi".
5. WHEN the user visits /pengenalan/sub-4, THE System SHALL display placeholder content indicating "akan diisi".

### Requirement 6: Video Tutorial Page

**User Story:** Sebagai pramusaji baru, saya ingin menonton video tutorial, sehingga saya bisa belajar secara visual.

#### Acceptance Criteria

1. WHEN the user visits /video-tutorial, THE System SHALL display a list of video cards loaded from content data file.
2. WHEN displaying a video card, THE System SHALL show title, description, and action buttons.
3. WHEN the user clicks "Buka" button on a video card, THE System SHALL open Google Drive view link (https://drive.google.com/file/d/{driveFileId}/view) in new tab.
4. WHEN a video has isDownloadable set to true, THE System SHALL display a "Download" button linking to https://drive.google.com/uc?export=download&id={driveFileId}.
5. WHEN displaying the video tutorial page, THE System SHALL show a note: "Jika file private, pastikan login akun Google yang punya akses."

### Requirement 7: Pendaftaran Form

**User Story:** Sebagai calon pramusaji, saya ingin mengisi form pendaftaran, sehingga saya bisa mendaftar sebagai pramusaji.

#### Acceptance Criteria

1. WHEN the user visits /pendaftaran, THE System SHALL display a registration form with Netlify Forms integration.
2. WHEN displaying the form, THE System SHALL include form name "pendaftaran-pramusaji" and data-netlify="true" attribute.
3. WHEN displaying the form, THE System SHALL include honeypot field for spam prevention.
4. WHEN displaying the form, THE System SHALL include required fields: Nama and No WhatsApp.
5. WHEN the user successfully submits the form, THE System SHALL redirect to a success page with confirmation message.

### Requirement 8: Hierarchical Navigation

**User Story:** Sebagai pengunjung, saya ingin navigasi yang jelas dan terstruktur, sehingga saya tidak tersesat saat menjelajahi website.

#### Acceptance Criteria

1. WHEN the user is on a category page (Pendahuluan/Pengenalan), THE System SHALL display a sidebar with sub-navigation links.
2. WHEN displaying any page, THE System SHALL show breadcrumb navigation (e.g., "Home > Pendahuluan > Pakaian Kerja").
3. WHEN the user clicks a breadcrumb link, THE System SHALL navigate to the corresponding page.

### Requirement 9: Search Functionality

**User Story:** Sebagai pengunjung, saya ingin mencari halaman berdasarkan judul, sehingga saya bisa menemukan informasi dengan cepat.

#### Acceptance Criteria

1. WHEN displaying the header, THE System SHALL include a search input field.
2. WHEN the user types in the search field, THE System SHALL filter and display matching page titles from available routes.
3. WHEN the user clicks a search result, THE System SHALL navigate to the selected page.

### Requirement 10: Content Management with Decap CMS

**User Story:** Sebagai admin, saya ingin mengedit konten melalui UI yang mudah, sehingga saya tidak perlu mengedit file secara manual.

#### Acceptance Criteria

1. WHEN the admin visits /admin, THE System SHALL display Decap CMS interface.
2. WHEN using Decap CMS, THE System SHALL provide collections for Pendahuluan pages, Pengenalan pages, and Video Tutorial list.
3. WHEN the admin saves content in Decap CMS, THE System SHALL update the corresponding Markdown files in the repository.

### Requirement 11: SEO and Performance

**User Story:** Sebagai pemilik website, saya ingin website yang SEO-friendly dan cepat, sehingga website mudah ditemukan dan nyaman diakses.

#### Acceptance Criteria

1. WHEN rendering any page, THE System SHALL include appropriate title and meta description tags.
2. WHEN building the website, THE System SHALL generate static HTML files for optimal performance.
3. WHEN deploying to Netlify, THE System SHALL work without server-side runtime requirements.

### Requirement 12: Footer

**User Story:** Sebagai pengunjung, saya ingin melihat informasi kontak dan copyright di footer, sehingga saya tahu cara menghubungi admin.

#### Acceptance Criteria

1. WHEN displaying any page, THE System SHALL show a footer with WhatsApp contact button.
2. WHEN displaying the footer, THE System SHALL show copyright text with current year.

### Requirement 13: Mobile-First Responsive Design

**User Story:** Sebagai pengunjung mobile, saya ingin website yang nyaman diakses dari smartphone, sehingga saya bisa membaca informasi kapan saja.

#### Acceptance Criteria

1. WHEN the website is viewed on mobile devices, THE System SHALL display a responsive layout optimized for small screens.
2. WHEN the website is viewed on mobile devices, THE System SHALL provide a mobile-friendly navigation menu.
3. WHEN the website is viewed on larger screens, THE System SHALL expand the layout to utilize available space.
