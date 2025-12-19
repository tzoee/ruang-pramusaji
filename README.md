# Ruang Pramusaji

Portal informasi dan onboarding untuk pramusaji baru. Website ini dibangun dengan Astro dan siap deploy ke Netlify.

## 🚀 Fitur

- **Hierarchical Navigation** - Struktur navigasi bertingkat dengan sidebar dan breadcrumb
- **Mobile-First Design** - Responsif dan optimal di semua perangkat
- **Decap CMS** - Edit konten via UI tanpa coding
- **Netlify Forms** - Form pendaftaran dengan spam protection
- **Video Tutorial** - Integrasi dengan Google Drive
- **WhatsApp CTA** - Tombol kontak langsung ke WhatsApp

## 📁 Struktur Folder

```
├── public/
│   ├── admin/           # Decap CMS
│   ├── logo.svg         # Logo website
│   └── favicon.svg      # Favicon
├── src/
│   ├── components/      # Komponen Astro
│   ├── content/         # Konten Markdown
│   │   ├── pendahuluan/ # Halaman Pendahuluan
│   │   └── pengenalan/  # Halaman Pengenalan
│   ├── data/            # Data JSON (videos, navigation)
│   ├── layouts/         # Layout templates
│   ├── pages/           # Halaman website
│   ├── styles/          # Global CSS
│   └── utils/           # Utility functions
├── netlify.toml         # Konfigurasi Netlify
└── package.json
```

## 🛠️ Development

### Prerequisites

- Node.js 20+
- npm atau yarn

### Instalasi

```bash
# Clone repository
git clone <repo-url>
cd ruang-pramusaji

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Website akan berjalan di `http://localhost:4321`

### Build

```bash
npm run build
```

Output akan ada di folder `dist/`

## 🌐 Deploy ke Netlify

### Cara 1: Via Netlify UI

1. Push code ke GitHub/GitLab
2. Login ke [Netlify](https://netlify.com)
3. Klik "Add new site" > "Import an existing project"
4. Pilih repository
5. Netlify akan otomatis mendeteksi konfigurasi dari `netlify.toml`
6. Klik "Deploy site"

### Cara 2: Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### Setup Netlify Identity (untuk CMS)

1. Di Netlify dashboard, buka site settings
2. Pergi ke "Identity" > "Enable Identity"
3. Di "Registration preferences", pilih "Invite only"
4. Di "External providers", tambahkan provider jika perlu
5. Pergi ke "Services" > "Git Gateway" > "Enable Git Gateway"
6. Invite user admin via "Identity" > "Invite users"

## ✏️ Update Konten

### Via Decap CMS (Recommended)

1. Buka `https://your-site.netlify.app/admin`
2. Login dengan akun yang sudah di-invite
3. Edit konten yang diinginkan
4. Klik "Publish"

### Via File Markdown

Edit file di folder `src/content/`:

```markdown
---
title: Judul Halaman
description: Deskripsi singkat
order: 1
---

Konten halaman dalam format Markdown...
```

## 🎬 Menambah Video Tutorial

### Via CMS

1. Buka `/admin`
2. Pilih "Video Tutorial"
3. Klik "Add videos"
4. Isi form:
   - **Judul**: Nama video
   - **Deskripsi**: Penjelasan singkat
   - **Google Drive File ID**: ID dari URL Google Drive
   - **Kategori**: (opsional) Kategori video
   - **Bisa Didownload**: Centang jika video boleh didownload

### Via File JSON

Edit `src/data/videos.json`:

```json
{
  "videos": [
    {
      "title": "Judul Video",
      "description": "Deskripsi video",
      "driveFileId": "FILE_ID_DARI_GOOGLE_DRIVE",
      "category": "Kategori",
      "isDownloadable": true
    }
  ]
}
```

### Cara Mendapatkan Google Drive File ID

1. Buka file di Google Drive
2. Klik "Share" > "Copy link"
3. URL akan seperti: `https://drive.google.com/file/d/ABC123XYZ/view`
4. File ID adalah bagian `ABC123XYZ`

### Pengaturan Akses File

- **Public**: Siapa saja bisa akses
- **Private**: Hanya user dengan akses yang bisa melihat
- Untuk file private, user perlu login ke Google dengan akun yang punya akses

## 📝 Form Pendaftaran

### Netlify Forms

Form sudah terintegrasi dengan Netlify Forms. Submission bisa dilihat di:
1. Netlify Dashboard > Forms > pendaftaran-pramusaji

### Integrasi Google Sheets (Opsional)

Untuk menyimpan submission ke Google Sheets:

#### 1. Buat Google Sheet

Buat spreadsheet baru dengan kolom: `Timestamp`, `Nama`, `WhatsApp`, `Email`, `Pesan`

#### 2. Buat Apps Script

1. Di Google Sheet, buka Extensions > Apps Script
2. Paste kode berikut:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    new Date(),
    data.data.nama || '',
    data.data.whatsapp || '',
    data.data.email || '',
    data.data.pesan || ''
  ]);
  
  return ContentService.createTextOutput('OK');
}
```

3. Deploy > New deployment > Web app
4. Execute as: Me, Who has access: Anyone
5. Copy URL deployment

#### 3. Setup Webhook di Netlify

1. Netlify Dashboard > Forms > Form notifications
2. Add notification > Outgoing webhook
3. URL to notify: Paste URL Apps Script
4. Event: New form submission

## 🎨 Kustomisasi

### Warna Theme

Edit CSS variables di `src/styles/global.css`:

```css
:root {
  --color-primary: #DC2626;    /* Merah */
  --color-accent: #FBBF24;     /* Kuning */
  --color-background: #FFFFFF; /* Putih */
}
```

### Logo

Ganti file `public/logo.svg` dengan logo Anda.

### WhatsApp Number

Edit di `src/utils/urls.ts`:

```typescript
export const WHATSAPP_NUMBER = '6281617289303';
```

## 📄 License

MIT License
