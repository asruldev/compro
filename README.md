# Seni Kode - Company Profile Website

Website company profile modern dan responsif untuk Seni Kode, perusahaan web development yang mengkhususkan diri dalam pembuatan website berkualitas tinggi.

## 🚀 Fitur Utama

### Design & UI/UX
- **Design Modern**: Menggunakan gradient colors dan typography yang elegan
- **Responsive Design**: Optimal di semua perangkat (desktop, tablet, mobile)
- **Smooth Animations**: Animasi yang halus dan interaktif
- **Mobile-First Approach**: Dioptimalkan untuk pengalaman mobile

### Sections
1. **Hero Section**: Landing page dengan call-to-action yang menarik
2. **Services**: Menampilkan 6 layanan utama web development
3. **Portfolio**: Showcase proyek-proyek terbaik dengan modal popup
4. **About**: Informasi perusahaan dengan statistik animasi
5. **Contact**: Form kontak dengan validasi dan notifikasi
6. **Footer**: Informasi lengkap dengan social media links

### Interaktivitas
- **Mobile Navigation**: Hamburger menu untuk mobile
- **Smooth Scrolling**: Navigasi halus antar section
- **Form Validation**: Validasi form kontak real-time
- **Notification System**: Sistem notifikasi untuk feedback user
- **Portfolio Modal**: Popup detail untuk setiap portfolio item
- **Counter Animation**: Animasi angka statistik
- **Typing Effect**: Efek mengetik pada hero title

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Semantic markup
- **CSS3**: Modern styling dengan Flexbox dan Grid
- **JavaScript (ES6+)**: Interaktivitas dan animasi
- **Font Awesome**: Icons
- **Google Fonts**: Typography (Inter)

## 📁 Struktur File

```
company-pro/
├── index.html          # File HTML utama dengan form Formspree
├── styles.css          # Stylesheet CSS
├── script.js           # JavaScript dengan form validation
├── thank-you.html      # Halaman terima kasih setelah form submit
└── README.md           # Dokumentasi proyek
```

## 🎨 Design System

### Colors
- **Primary Blue**: `#2563eb`
- **Gradient Purple**: `#667eea` to `#764ba2`
- **Accent Yellow**: `#fbbf24`
- **Dark Gray**: `#1f2937`
- **Light Gray**: `#f8fafc`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Cards**: Service cards dengan hover effects
- **Buttons**: Gradient buttons dengan animations
- **Forms**: Modern form styling dengan focus states
- **Navigation**: Fixed navbar dengan backdrop blur

## 🚀 Cara Menjalankan

1. **Clone atau download** semua file ke direktori lokal
2. **Buka file** `index.html` di browser web
3. **Atau gunakan live server** untuk development:
   ```bash
   # Jika menggunakan VS Code dengan Live Server extension
   # Klik kanan pada index.html -> "Open with Live Server"
   ```

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 768px - 480px
- **Mobile**: < 480px

## 🔧 Customization

### Mengubah Konten
1. **Edit `index.html`** untuk mengubah teks dan konten
2. **Update `styles.css`** untuk mengubah styling
3. **Modify `script.js`** untuk mengubah interaktivitas

### Mengubah Warna
Edit variabel warna di `styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --gradient-start: #667eea;
    --gradient-end: #764ba2;
    --accent-color: #fbbf24;
}
```

### Menambah Portfolio
Tambahkan item baru di section portfolio:
```html
<div class="portfolio-item">
    <div class="portfolio-image">
        <img src="path/to/image.jpg" alt="Project Name">
    </div>
    <div class="portfolio-overlay">
        <h3>Project Name</h3>
        <p>Project description</p>
        <div class="portfolio-tech">
            <span>Technology 1</span>
            <span>Technology 2</span>
        </div>
    </div>
</div>
```

## 📧 Form Handling dengan Formspree

Website ini menggunakan Formspree untuk menangani form kontak secara otomatis dan reliable.

### 🚀 Formspree Integration

1. **Formspree Account** - Daftar di [Formspree.io](https://formspree.io)
2. **Form Configuration** - Form sudah dikonfigurasi dengan Formspree
3. **Email Notifications** - Auto email ke admin setiap form submission
4. **Thank You Page** - Redirect ke halaman terima kasih setelah submit

### 📋 Fitur Formspree:
- ✅ **Reliable** - Tidak ada masalah deployment
- ✅ **Easy setup** - Tidak perlu server setup
- ✅ **Email notifications** - Auto email ke admin
- ✅ **Spam protection** - Built-in spam protection
- ✅ **Free tier** - Gratis untuk 50 submissions/bulan

### 🔧 Konfigurasi:
- **Formspree URL**: `https://formspree.io/f/mpwlyqzp`
- **Thank You Page**: `thank-you.html`
- **Email Subject**: "Pesan Baru dari Website Seni Kode"

## 🌐 Deployment

### Static Hosting
- **Netlify**: Drag & drop folder ke Netlify
- **Vercel**: Connect repository ke Vercel
- **GitHub Pages**: Push ke GitHub repository

### Custom Domain
1. **Upload files** ke hosting provider
2. **Configure DNS** untuk custom domain
3. **Update contact information** di website

## 📈 SEO Optimization

Website sudah dioptimasi untuk SEO dengan:
- **Meta tags** yang lengkap
- **Semantic HTML** structure
- **Alt text** untuk images
- **Structured data** (bisa ditambahkan)
- **Fast loading** dengan optimized assets

## 🔒 Security

- **Form validation** di client-side
- **XSS protection** dengan proper escaping
- **HTTPS ready** untuk production

## 📞 Support

Untuk pertanyaan atau dukungan:
- **Email**: info@senikode.com
- **Phone**: +62 812-3456-7890

## 📄 License

© 2024 Seni Kode. All rights reserved.

---

**Dibuat dengan ❤️ oleh Seni Kode Team** 