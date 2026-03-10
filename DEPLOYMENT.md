# 🚀 Deployment Guide - Warung Fotocopy Website

## ✅ Pre-Deployment Checklist

- [x] Build successful: `npm run build` ✅
- [x] Git initialized with 3 commits ✅
- [x] netlify.toml configured ✅
- [x] All pages tested locally ✅
- [x] WhatsApp integration verified ✅
- [x] Mobile responsive working ✅

**Status:** Ready for production deployment!

---

## 🎯 Choose Your Deployment Method

### Method 1: Netlify Drag & Drop (FASTEST) ⭐

**Perfect for:** First deployment, no Git needed

#### Step-by-Step:

1. **Open Netlify Drop:**
   - URL: https://app.netlify.com/drop
   - Open in browser (Chrome/Edge/Firefox)

2. **Drag folder to Netlify:**
   - Open Windows Explorer
   - Navigate to: `C:\Users\LOQ\Desktop\web-atk`
   - Drag entire folder onto the Netlify drop area
   - OR: Select all files → drag to Netlify

3. **Wait for deployment:**
   - Netlify will upload & build automatically
   - Status: "Site is live!"
   - Takes ~10-20 seconds

4. **Your live domain:**
   - Example: `https://proud-Bear-12a3b.netlify.app`
   - This is your temporary live domain
   - Share this URL!

5. **(Optional) Set custom domain:**
   - Netlify Dashboard → Your Site → Domain Management
   - "Add Custom Domain" → warungfotocopy.com (jika ada)
   - Update DNS at domain registrar
   - ~15 minutes untuk DNS propagate

#### Keuntungan:

- ✅ Tercepat (5 menit total)
- ✅ No terminal commands
- ✅ Instant live preview
- ✅ Free SSL/HTTPS automatic

#### Kekurangan:

- Manual upload setiap update
- Tidak ada version control di Netlify

---

### Method 2: GitHub Pages + Netlify (PROFESSIONAL) 🔥

**Perfect for:** Long-term, versioning, auto-deploy

#### Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `warung-fotocopy-website`
3. Description: "Website company profile Warung Fotocopy"
4. **Select:** Public (agar bisa GitHub Pages)
5. **Do NOT** initialize with README (kita sudah punya)
6. Click: **Create repository**

#### Step 2: Push ke GitHub

Run in Terminal (PowerShell):

```powershell
cd C:\Users\LOQ\Desktop\web-atk

# Add remote (ganti USERNAME dengan akun GitHub Anda)
git remote add origin https://github.com/USERNAME/warung-fotocopy-website.git

# Rename branch ke main
git branch -M main

# Push ke GitHub
git push -u origin main
```

**Expected output:**

```
Enumerating objects: 25, done.
...
To https://github.com/USERNAME/warung-fotocopy-website.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

#### Step 3: Enable GitHub Pages (Optional)

Jika ingin deploy via GitHub Pages:

1. Go to repo di GitHub
2. **Settings** → **Pages**
3. **Source:** Select `main` branch
4. **Save**
5. Website live di: `https://USERNAME.github.io/warung-fotocopy-website`

(Ini butuh 1-2 menit untuk activate)

#### Step 4: Deploy via Netlify (Recommended)

Di Netlify Dashboard:

1. **New site from Git** → Click
2. **Connect account** → GitHub
3. **Select repo:** warung-fotocopy-website
4. **Basic build settings:**
   - Build command: `npm run build` (sudah di netlify.toml)
   - Publish directory: `.` (sudah di netlify.toml)
5. **Deploy!** → Automatic build & live

**Hasil:**

- Netlify domain: `https://warung-fotocopy-website.netlify.app`
- Atau custom: `warungfotocopy.com` (jika set di DNS)

#### Step 5: Enable Auto-Deploy

Sekarang setiap kali Anda push ke GitHub:

```bash
git push origin main
```

Netlify otomatis:

1. Detect push
2. Run `npm run build`
3. Deploy updated site (2-3 menit)

#### Keuntungan:

- ✅ Version control penuh
- ✅ History semua perubahan
- ✅ Auto-deploy = no manual upload
- ✅ Team collaboration ready
- ✅ Backup di GitHub + Netlify
- ✅ Professional setup

#### Kekurangan:

- Butuh akun GitHub (free)
- Sedikit lebih kompleks setup

---

### Method 3: Traditional Hosting (Niagahoster, Hostinger, etc.)

#### Jika sudah punya hosting:

1. **Build locally:**

   ```bash
   npm run build
   ```

2. **Upload via FTP:**
   - Software: FileZilla (free)
   - Upload folder `C:\Users\LOQ\Desktop\web-atk` ke hosting
   - Set domain DNS ke hosting IP
   - Done!

---

## 📋 Post-Deployment Testing

Setelah live, test checklist:

### Immediate Test (5 menit)

- [ ] Homepage load cepat
- [ ] Navigation bekerja (semua link)
- [ ] Navbar responsive mobile
- [ ] WhatsApp button → konfirmasi nomor `+62 821-2459-0919`

### Functional Test (10 menit)

- [ ] Calculator: Test hitung fotocopy 100 lembar
- [ ] Form: Isi contact form, lihat WhatsApp preview
- [ ] Business hours: Cek tampil "BUKA/TUTUP" benar
- [ ] Mobile menu: Toggle hamburger ☰ bekerja

### Performance Test

- [ ] Check Lighthouse (di DevTools):
  - Performance ≥ 85 ✅
  - Accessibility ≥ 85 ✅
  - Best Practices ≥ 85 ✅
  - SEO ≥ 85 ✅

- [ ] Check Network tab (semua files load):
  - output.css ✅
  - main.js ✅
  - config.js ✅
  - whatsapp-widget.js ✅

### Browser Compatibility

- [ ] Chrome (Windows/Mac)
- [ ] Firefox (Windows/Mac)
- [ ] Safari (Mac/iPhone)
- [ ] Edge (Windows)

---

## 🔗 Share Live Link

Setelah deployed:

**Copy & share:**

```
https://your-domain.netlify.app
```

Atau kirim ke Anda WhatsApp:

- Cek di browser mobile
- Test WhatsApp button langsung dari phone

---

## 🆘 Troubleshooting

### "Build failed" di Netlify

**Solusi:**

1. Check build logs di Netlify dashboard
2. Verify `netlify.toml` benar (sudah included)
3. Verify `package.json` ada script build

### "CSS tidak load" (blank page)

**Solusi:**

1. Refresh hard: Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)
2. Clear browser cache
3. Check DevTools → Network tab → CSS file status (should be 200 OK)

### "WhatsApp link not working"

**Solusi:**

1. Check nomor di `assets/js/config.js` benar
2. Format: `+62 821-2459-0919` atau `+6282124590919`
3. Test manual: wa.me/6282124590919 (di browser address bar)

### "Mobile menu stuck"

**Solusi:**

1. Hard refresh
2. Check JavaScript console untuk errors
3. Verify `assets/js/main.js` loaded (Network tab)

---

## 📞 Support

If deployment issues:

1. **Check Netlify Docs:** https://docs.netlify.com
2. **Check GitHub Pages Guide:** https://pages.github.com
3. **Browser DevTools:**
   - F12 → Console tab → check for JS errors
   - Network tab → check file statuses & sizes
   - Performance tab → check load time

---

## 🎉 Next Steps (After Deployment)

1. **Monitor uptime:** Set up email alerts di Netlify
2. **Analytics:** Add Google Analytics 4
3. **Backups:** Regular git commits
4. **Updates:** Edit content di `assets/js/config.js`, push to GitHub, Netlify auto-deploys

---

**You're all set! Choose method above and deploy now!** 🚀
