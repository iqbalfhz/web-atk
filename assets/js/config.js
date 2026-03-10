// Business Configuration
const BUSINESS_CONFIG = {
  name: "Warung Fotocopy",
  tagline: "Solusi Lengkap Fotocopy & ATK Termurah",
  description:
    "Warung Fotocopy menyediakan layanan lengkap fotocopy, cetak warna, laminating, jilid, dan penjualan ATK dengan harga kompetitif dan kualitas terjamin.",

  // Contact Information
  phone: "+62 821-2459-0919",
  phoneDisplay: "+62 821-2459-0919",
  email: "iqbalfahrozi284@gmail.com",
  location: "Kota Tangerang",
  address: "Kota Tangerang, Indonesia",

  // Business Hours (format: "Day HH:MM-HH:MM")
  businessHours: {
    monday: "08:00-22:00",
    tuesday: "08:00-22:00",
    wednesday: "08:00-22:00",
    thursday: "08:00-22:00",
    friday: "08:00-22:00",
    saturday: "08:00-22:00",
    sunday: "CLOSED",
  },
  businessHoursText: "Senin-Sabtu: 08:00-22:00 | Minggu: Tutup",

  // Social Media
  social: {
    whatsapp: "https://wa.me/6282124590919",
    instagram: "#",
    facebook: "#",
    tiktok: "#",
  },

  // Services & Pricing
  services: [
    {
      id: "fotocopy-bw",
      name: "Fotocopy Hitam Putih",
      category: "Fotocopy",
      description:
        "Fotocopy berkualitas tinggi dengan hasil yang jelas dan tajam. Ideal untuk dokumen, makalah, dan berbagai keperluan fotocopy standar.",
      basePrice: 150,
      priceUnit: "per lembar",
      pricingTiers: [
        { min: 1, max: 100, price: 150 },
        { min: 101, max: 500, price: 130 },
        { min: 501, max: 1000, price: 100 },
        { min: 1001, price: 80 },
      ],
      minOrder: 1,
      turnaroundTime: "30 menit - 1 jam",
      icon: "📄",
    },
    {
      id: "cetak-warna",
      name: "Cetak Warna",
      category: "Cetak Warna",
      description:
        "Cetak warna profesional untuk poster, brosur, kartu nama, dan desain grafis. Menggunakan printer berkualitas tinggi dengan warna yang tajam dan akurat.",
      basePrice: 500,
      priceUnit: "per lembar (A4)",
      pricingTiers: [
        { min: 1, max: 50, price: 500 },
        { min: 51, max: 200, price: 450 },
        { min: 201, max: 500, price: 400 },
        { min: 501, price: 350 },
      ],
      minOrder: 1,
      turnaroundTime: "1-2 jam",
      icon: "🎨",
    },
    {
      id: "laminating",
      name: "Laminating",
      category: "Finishing",
      description:
        "Laminating untuk melindungi dokumen dan membuat tampilan lebih profesional. Tersedia dalam berbagai ukuran dan ketebalan.",
      basePrice: 5000,
      priceUnit: "per lembar",
      minOrder: 1,
      turnaroundTime: "30 menit - 1 jam",
      icon: "✨",
    },
    {
      id: "jilid",
      name: "Jilid",
      category: "Finishing",
      description:
        "Layanan jilid untuk skripsi, tugas kuliah, proposal, dan dokumen penting lainnya. Tersedia dalam berbagai model jilid.",
      basePrice: 10000,
      priceUnit: "per buku",
      minOrder: 1,
      turnaroundTime: "2-4 jam",
      icon: "📚",
    },
    {
      id: "penjualan-atk",
      name: "Penjualan ATK",
      category: "ATK",
      description:
        "Penjualan lengkap alat tulis kantor dan sekolah. Stok selalu tersedia dengan harga grosir yang kompetitif.",
      basePrice: 0,
      priceUnit: "Sesuai harga supplier",
      minOrder: 0,
      turnaroundTime: "Instant",
      icon: "✏️",
    },
  ],

  // Promo Banner Content
  promoBanner: {
    active: true,
    text: "🎉 Dapatkan diskon 10% untuk pembelian fotocopy lebih dari 500 lembar!",
    cta: "Hubungi Kami",
  },

  // FAQ Content
  faqItems: [
    {
      category: "Umum",
      items: [
        {
          q: "Apa itu Warung Fotocopy?",
          a: "Warung Fotocopy adalah usaha fotocopy yang menyediakan layanan lengkap mulai dari fotocopy, cetak warna, laminating, jilid, hingga penjualan ATK dengan harga kompetitif dan kualitas terjamin.",
        },
        {
          q: "Berapa lama usaha Warung Fotocopy berdiri?",
          a: "Warung Fotocopy telah melayani pelanggan dengan dedikasi tinggi selama bertahun-tahun dengan komitmen memberikan layanan terbaik.",
        },
        {
          q: "Di mana lokasi Warung Fotocopy?",
          a: "Kami berlokasi di Kota Tangerang. Untuk informasi lengkap alamat, silakan hubungi kami via WhatsApp atau email.",
        },
      ],
    },
    {
      category: "Pemesanan",
      items: [
        {
          q: "Bagaimana cara memesan?",
          a: "Anda bisa menghubungi kami via WhatsApp, telepon, atau mengisi form pemesanan di website ini. Tim kami akan segera merespons pesanan Anda.",
        },
        {
          q: "Apakah ada minimum order?",
          a: "Tidak ada minimum order untuk sebagian besar layanan kami. Kami siap melayani pesanan dari jumlah kecil hingga jumlah besar.",
        },
        {
          q: "Bisakah saya revisi desain?",
          a: "Tentu, kami memberikan kesempatan revisi sesuai dengan jenis pekerjaan yang Anda pesan. Hubungi tim kami untuk detail lebih lanjut.",
        },
      ],
    },
    {
      category: "Harga & Pembayaran",
      items: [
        {
          q: "Berapa harga fotocopy?",
          a: "Harga fotocopy hitam-putih mulai dari Rp 150 per lembar untuk pembelian kecil. Semakin banyak jumlah, semakin hemat harganya.",
        },
        {
          q: "Bagaimana sistem pembayaran?",
          a: "Kami menerima pembayaran via transfer bank, tunai, dan metode pembayaran lainnya. Diskusikan dengan tim kami untuk detail pembayaran.",
        },
        {
          q: "Apakah ada diskon untuk pembelian dalam jumlah besar?",
          a: "Ya, kami menawarkan diskon khusus untuk pembelian dalam jumlah besar. Hubungi kami untuk mendapatkan penawaran harga terbaik.",
        },
      ],
    },
    {
      category: "Pengiriman",
      items: [
        {
          q: "Apakah tersedia layanan pengiriman?",
          a: "Ya, kami menyediakan layanan pengiriman untuk area Kota Tangerang. Biaya pengiriman akan dihitung sesuai lokasi tujuan.",
        },
        {
          q: "Berapa lama estimasi pengerjaan?",
          a: "Estimasi pengerjaan tergantung dari jenis dan volume pekerjaan. Fotocopy biasanya 30 menit - 1 jam, cetak warna 1-2 jam.",
        },
      ],
    },
    {
      category: "Kualitas",
      items: [
        {
          q: "Bagaimana jaminan kualitas?",
          a: "Kami menggunakan peralatan berkualitas tinggi dan staff terlatih untuk memastikan setiap hasil pekerjaan memenuhi standar kualitas terbaik.",
        },
        {
          q: "Bagaimana jika hasil tidak sesuai?",
          a: "Jika hasil tidak sesuai dengan ekspektasi, kami siap melakukan perbaikan atau penggantian tanpa biaya tambahan.",
        },
      ],
    },
  ],

  // Testimonials
  testimonials: [
    {
      name: "Budi Santoso",
      company: "PT Maju Jaya",
      rating: 5,
      text: "Layanan fotocopy mereka sangat cepat dan berkualitas. Harga juga sangat kompetitif untuk pembelian dalam jumlah besar.",
      avatar: "👨‍💼",
    },
    {
      name: "Siti Nurhaliza",
      company: "Universitas",
      rating: 5,
      text: "Saya sangat puas dengan layanan jilid mereka. Hasil rapi dan profesional, harga terjangkau, dan pengerjaan cepat.",
      avatar: "👩‍🎓",
    },
    {
      name: "Ahmad Wijaya",
      company: "Studio Desain",
      rating: 5,
      text: "Untuk cetak warna, hasil print mereka sangat bagus dengan warna yang akurat. Saya selalu percayakan cetak desain saya ke sini.",
      avatar: "👨‍🎨",
    },
  ],
};

// Delivery Info
const DELIVERY_CONFIG = {
  areas: [
    {
      name: "Kota Tangerang",
      estimate: "1-2 jam",
      cost: "Gratis untuk pembelian >Rp 100.000",
      note: "Pengiriman di hari yang sama untuk pemesanan sebelum jam 12 siang",
    },
    {
      name: "Area sekitar Tangerang",
      estimate: "2-4 jam",
      cost: "Rp 10.000 - 25.000",
      note: "Tergantung lokasi tujuan",
    },
  ],
  expressOption: {
    name: "Same-day (Express)",
    cost: "Tambah Rp 20.000",
    note: "Hanya untuk area Kota Tangerang, pemesanan minimal 1 jam sebelum closing",
  },
  paymentMethods: [
    "Transfer Bank (BRI, BCA, MANDIRI)",
    "Cash / Tunai",
    "E-Wallet (GCash, OVO, Dana)",
  ],
};

// Helper function to get business hours status
function getBusinessHoursStatus() {
  const now = new Date();
  const dayIndex = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const currentTime =
    now.getHours().toString().padStart(2, "0") +
    ":" +
    now.getMinutes().toString().padStart(2, "0");

  const dayNames = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const todayKey = dayNames[dayIndex];
  const todayHours = BUSINESS_CONFIG.businessHours[todayKey];

  if (todayHours === "CLOSED") {
    return { isOpen: false, status: "Tutup", next: "Buka besok" };
  }

  const [openTime, closeTime] = todayHours.split("-");
  const isOpen = currentTime >= openTime && currentTime < closeTime;

  return {
    isOpen,
    status: isOpen ? "Buka Sekarang" : "Tutup",
    hours: todayHours,
  };
}

// Export
if (typeof module !== "undefined" && module.exports) {
  module.exports = { BUSINESS_CONFIG, DELIVERY_CONFIG, getBusinessHoursStatus };
}
