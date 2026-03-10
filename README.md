# 🏢 Warung Fotocopy - Website Company Profile

Website company profile modern untuk **Warung Fotocopy** - solusi lengkap fotocopy, cetak warna, laminating, jilid, dan penjualan ATK di Kota Tangerang.

## 📋 Fitur-Fitur

✅ **8 Halaman Lengkap**

- Home (hero, features, services preview, testimonials, FAQ teaser)
- About (brand story, mission, work process, trust signals)
- Services (detailed catalog dengan pricing tiers)
- Calculator (price estimator real-time)
- Gallery (portfolio showcase)
- FAQ (25+ pertanyaan umum)
- Delivery (shipping info & payment methods)
- Contact (order form + testimonial submission)

✅ **Interactive Features**

- Floating WhatsApp widget dengan quick menu
- Real-time business hours display
- Promo banner (dismissible & sticky)
- Price calculator dengan diskon otomatis
- Form validation & WhatsApp integration
- Mobile-responsive design (320px - 1440px+)
- Smooth animations & transitions

✅ **SEO Optimization**

- Meta tags & Open Graph
- JSON-LD LocalBusiness schema
- Sitemap & robots.txt
- Semantic HTML5 structure
- Fast loading performance

✅ **Modern Tech Stack**

- Pure HTML5 (semantic, accessible)
- Tailwind CSS 3.4 (utility-first styling)
- Vanilla JavaScript (no frameworks)
- Zero external dependencies (CSS/JS)
- Lightweight & fast (~50KB CSS, <20KB JS)

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

Ini akan menginstall Tailwind CSS, PostCSS, dan Autoprefixer.

### 2. Development Mode (Watch CSS Changes)

```bash
npm run dev
```

Buka file HTML di browser (live reload dengan ekstensi browser, atau manual refresh).

### 3. Production Build

```bash
npm run build
```

Menghasilkan minified CSS (`assets/css/output.css`).

### 4. Serve Locally (Optional)

**Using Python 3:**

```bash
python -m http.server 8000
```

**Using Python 2:**

```bash
python -m SimpleHTTPServer 8000
```

Buka browser: `http://localhost:8000`

---

## 📁 Project Structure

```
web-atk/
├── index.html              # Home page
├── about.html              # About company
├── services.html           # Service catalog
├── calculator.html         # Price calculator
├── gallery.html            # Portfolio gallery
├── faq.html                # FAQ accordion
├── delivery.html           # Shipping & payment
├── contact.html            # Order & testimonial forms
├── robots.txt              # SEO robots directives
├── sitemap.xml             # SEO sitemap
├── package.json            # NPM dependencies
├── tailwind.config.js      # Tailwind customization
├── postcss.config.js       # PostCSS config
├── assets/
│   ├── css/
│   │   ├── input.css       # Tailwind directives + custom components
│   │   └── output.css      # Generated CSS (after build)
│   └── js/
│       ├── config.js       # Business config (all data)
│       ├── main.js         # Global interactivity
│       ├── calculator.js   # Price calculation logic
│       ├── form.js         # Form validation & WhatsApp
│       └── whatsapp-widget.js  # Floating widget
└── README.md               # This file
```

---

## ⚙️ Configuration

Semua data bisnis disimpan di `assets/js/config.js` - edit file ini untuk mengubah:

- **Business Info:** Nama, telepon, email, alamat, jam operasional
- **Services:** Daftar layanan dengan pricing tiers
- **Testimonials:** Ulasan pelanggan
- **FAQ:** Pertanyaan & jawaban
- **Delivery:** Area pengiriman & biaya
- **Business Hours Logic:** Fungsi `getBusinessHoursStatus()` untuk menghitung status BUKA/TUTUP

**Contoh mengubah nomor WhatsApp:**

```javascript
// Di config.js, cari:
whatsapp: "+62 821-2459-0919";
// Ubah menjadi nomor Anda
whatsapp: "+62 XXX-XXXX-XXXX";
```

---

## 🎨 Customization

### Ubah Warna Brand

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#E41E3F',  // Warna merah brand
        600: '#C8192B',
        700: '#A01626',
      },
      // ...
    },
  },
}
```

### Ubah Font

Fonts sudah di-import dari Google Fonts di `<head>` setiap HTML:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap"
  rel="stylesheet"
/>
```

Edit CSS di `assets/css/input.css`:

```css
html {
  @apply font-sans; /* Ubah font body default */
}

h1,
h2,
h3,
h4,
h5,
h6 {
  @apply font-heading; /* Ubah font heading default */
}
```

### Responsive Breakpoints

Built-in Tailwind breakpoints:

- `sm`: 640px (mobile)
- `md`: 768px (tablet)
- `lg`: 1024px (laptop)
- `xl`: 1280px (desktop)
- `2xl`: 1536px (wide desktop)

Gunakan di HTML:

```html
<div class="text-xl md:text-2xl lg:text-4xl">Responsive text</div>
```

---

## 📱 Testing Checklist

Sebelum deploy, test berikut:

### Responsive Testing

- [ ] Mobile (375px iPhone)
- [ ] Tablet (768px iPad)
- [ ] Desktop (1440px)

### Functionality Testing

- [ ] Navbar menu toggle (mobile)
- [ ] Business hours widget update (real-time)
- [ ] Promo banner dismiss & re-persist
- [ ] Calculator calculation accuracy
- [ ] Form validation (contact & testimonial)
- [ ] WhatsApp links generate correctly
- [ ] All page links work
- [ ] Footer social links (if added)

### Performance & SEO

- [ ] Lighthouse audit ≥85 score
  - Performance ≥85
  - Accessibility ≥85
  - Best Practices ≥85
  - SEO ≥85
- [ ] No console errors/warnings
- [ ] CSS loads correctly (output.css)
- [ ] All images optimized (<200KB per image)

### Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

---

## 🚢 Deployment

### Option 1: GitHub Pages (Recommended for Static Sites)

```bash
# 1. Initialize git
git init
git config user.name "Your Name"
git config user.email "your@email.com"

# 2. Add & commit
git add .
git commit -m "Initial website scaffold"

# 3. Create repository on GitHub (https://github.com/new)
# 4. Add remote
git remote add origin https://github.com/{username}/warung-fotocopy-website.git
git branch -M main
git push -u origin main

# 5. Enable Pages in GitHub repo settings:
# Settings > Pages > Source: main branch > Save
# Site will be live at: https://{username}.github.io/warung-fotocopy-website
```

### Option 2: Netlify (Better for Form Handling) ⭐ YANG SAYA REKOMENDASIKAN

**Via Drag & Drop (Termudah):**

1. Buka https://app.netlify.com/drop
2. Drag-n-drop folder `web-atk/` ke halaman Netlify
3. Website langsung live! Domain otomatis: `xxx.netlify.app`
4. (Optional) Set custom domain di Netlify dashboard

**Via GitHub (Untuk Auto-Deploy):**

1. Push repo ke GitHub: `git push origin main`
2. Di GitHub, buat Personal Access Token (Settings > Developer settings > Tokens)
3. Buka https://app.netlify.com > Connect repository
4. Pilih repo `warung-fotocopy-website`
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.` (root)
6. Deploy!
7. Setiap push ke GitHub, Netlify otomatis build & deploy

**Via Netlify CLI:**

```bash
npm install -g netlify-cli
netlify login       # Login via browser
netlify deploy --prod    # Deploy production
```

**Rekomendasi saya:** Gunakan Drag & Drop untuk cepat, atau GitHub untuk auto-deploy jika sering update.

### Option 3: Traditional Hosting (Bluehost, etc.)

1. Build locally: `npm run build`
2. FTP upload entire `web-atk/` folder to hosting
3. Set domain DNS to hosting provider
4. Done!

---

## 🔧 Troubleshooting

### CSS Not Loading (Blank Page)

**Problem:** `output.css` tidak ditemukan

**Solution:**

```bash
npm run build
# atau
npm run dev
```

Setelah Tailwind compile, refresh browser.

### Form Tidak Mengirim ke WhatsApp

**Problem:** WhatsApp link tidak generate pesan

**Kontrol:**

1. Buka browser console (F12)
2. Check for JavaScript errors
3. Pastikan `config.js` & `form.js` ter-load
4. Pastikan nomor WhatsApp di `config.js` benar

### Responsive Design Broken

**Problem:** Layout jelek di mobile

**Kontrol:**

1. Check `meta viewport` ada di `<head>`:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
   ```
2. Pastikan Tailwind CSS loaded (`output.css`)
3. Test di Chrome DevTools: F12 > Toggle device toolbar

### Business Hours Widget Always "BUKA"

**Problem:** Widget tdk update status dengan benar

**Kontrol:**

1. Pastikan `getBusinessHoursStatus()` di `config.js` benar
2. Check console: `console.log(BUSINESS_CONFIG.getBusinessHoursStatus())`
3. Pastikan jam operasional di `config.js` sesuai

---

## 📚 File-by-File Guide

### `assets/js/config.js`

**Purpose:** Single source of truth untuk semua business data

**Key Objects:**

- `BUSINESS_CONFIG`: Info bisnis, services, testimonials, FAQ
- `BUSINESS_CONFIG.getBusinessHoursStatus()`: Function untuk check BUKA/TUTUP status

### `assets/js/main.js`

**Purpose:** Global interactivity (menu, hours widget, promo dismiss)

**Main Functions:**

- `initMobileMenu()`: Toggle mobile navbar
- `updateHoursStatus()`: Update business hours display
- `initPromoBanner()`: Handle promo dismiss
- `openWhatsApp()`: Utility to open WhatsApp link

### `assets/js/calculator.js`

**Purpose:** Price calculation logic

**Main Functions:**

- `calculatePrice()`: Hitung harga berdasarkan service & quantity
- `calculatePriceResult()`: Get structured result object
- `displayCalculatorResult()`: Render hasil kalkulasi
- `generateCalculatorMessage()`: Buat pesan WhatsApp untuk kalkulator

### `assets/js/form.js`

**Purpose:** Form validation & submission

**Main Functions:**

- `validateContactForm()`: Validasi form pemesanan
- `validateTestimonialForm()`: Validasi form testimoni
- `generateWhatsAppMessage()`: Buat pesan dari form
- `showSuccessMessage()`: Display success notification

### `assets/js/whatsapp-widget.js`

**Purpose:** Floating WhatsApp widget dengan menu

**Features:**

- Sticky widget at bottom-right
- Click to toggle menu
- 3 quick options (Chat, Estimasi, Order)
- Auto pulse animation (3 detik)
- Session persist state

### `assets/css/input.css`

**Purpose:** Tailwind directives + custom components

**Sections:**

- `@tailwind` directives (base/components/utilities)
- Custom components: `.btn`, `.card`, `.input-field`, etc
- Custom animations: `@keyframes fadeInUp`, `pulse`
- Utilities: `.container-main`, `.gradient-bg`, `.text-gradient`

---

## 📊 Performance Metrics

Target untuk launch:

- **Page Load:** <2 detik (first contentful paint)
- **CSS Size:** <50KB (output.css minified)
- **JS Size:** <20KB (combined all scripts)
- **Total:** <200KB (all assets)
- **Lighthouse:** ≥85 untuk semua kategori

---

## 🎯 Next Steps (Phase 2)

- [ ] Setup Google Analytics 4
- [ ] Add customer contact form email handling (Netlify Forms/FormSubmit)
- [ ] Portfolio image gallery (optimize & lazy load)
- [ ] Blog integration (optional)
- [ ] Live chat widget (optional)
- [ ] Multiple language support (id/en)
- [ ] Dark mode toggle (optional)
- [ ] Social proof widgets (reviews API)

---

## 📞 Support & Maintenance

### Regular Maintenance Tasks

1. **Monthly:**
   - Review & respond to form submissions
   - Update gallery with new portfolio images
   - Monitor Google Analytics

2. **Quarterly:**
   - Check for broken links
   - Run Lighthouse audit
   - Update pricing in `config.js` if needed
   - Refresh testimonials

3. **As Needed:**
   - Update business hours in `config.js`
   - Add FAQs based on customer questions
   - Adjust shipping info if delivery areas change

---

## 📄 License

Website ini dibangun khusus untuk Warung Fotocopy. All rights reserved.

---

## 👨‍💻 Tech Stack Summary

- **Frontend:** HTML5 + Tailwind CSS 3.4 + Vanilla JS
- **Package Manager:** npm
- **Build Tool:** Tailwind CLI
- **Deployment:** GitHub Pages / Netlify / Traditional Hosting
- **SEO:** Meta tags, JSON-LD, Sitemap, robots.txt
- **Accessibility:** WCAG 2.1 AA compliant (semantic HTML + ARIA)
- **Performance:** Lightweight, no CDN needed, pure static

---

**Last Updated:** February 10, 2024  
**Version:** 1.0.0  
**Status:** 🟢 Production Ready
