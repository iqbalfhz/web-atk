// Form validation and submission handlers

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const testimonialForm = document.getElementById("testimonial-form");
  const starButtons = document.querySelectorAll(".star-btn");
  const ratingInput = document.getElementById("testi-rating");

  initStarRating(starButtons, ratingInput);

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name")?.value.trim() || "";
      const phone = document.getElementById("phone")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const service = document.getElementById("service")?.value || "";
      const message = document.getElementById("message")?.value.trim() || "";

      if (!validateContactForm(name, phone, service, message)) return;

      const waMessage = generateWhatsAppMessage({
        name,
        phone,
        email,
        service,
        message,
      });

      openWhatsApp(waMessage);

      showSuccessMessage(
        contactForm,
        "Terima kasih! Pesanan Anda telah dikirim ke WhatsApp kami.",
      );
      contactForm.reset();
    });
  }

  if (testimonialForm) {
    testimonialForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const testiName = document.getElementById("testi-name")?.value.trim() || "";
      const testiCompany = document.getElementById("testi-company")?.value.trim() || "";
      const testiRating = document.getElementById("testi-rating")?.value || "0";
      const testiMessage = document.getElementById("testi-message")?.value.trim() || "";
      const testiAgree = !!document.getElementById("testi-agree")?.checked;

      if (!validateTestimonialForm(testiName, testiMessage, testiRating, testiAgree)) return;

      const waMessage = generateTestimonialMessage({
        name: testiName,
        company: testiCompany,
        rating: testiRating,
        message: testiMessage,
      });

      openWhatsApp(waMessage);

      showSuccessMessage(
        testimonialForm,
        "Terima kasih atas testimoninya! Kami akan meninjau dan menampilkannya di website.",
      );

      testimonialForm.reset();
      if (ratingInput) ratingInput.value = "5";
      paintStars(starButtons, 5);
    });
  }
});

function getWhatsAppNumber() {
  const socialUrl = BUSINESS_CONFIG?.social?.whatsapp || "";
  const fromSocial = socialUrl.match(/wa\.me\/(\d+)/)?.[1];
  const fromPhone = (BUSINESS_CONFIG?.phone || "").replace(/\D/g, "");
  return fromSocial || fromPhone;
}

function openWhatsApp(message = "") {
  const phone = getWhatsAppNumber();
  if (!phone) {
    alert("Nomor WhatsApp belum dikonfigurasi.");
    return;
  }

  let url = `https://wa.me/${phone}`;
  if (message) {
    url += `?text=${encodeURIComponent(message)}`;
  }
  window.open(url, "_blank");
}

function initStarRating(starButtons, ratingInput) {
  if (!starButtons.length || !ratingInput) return;
  paintStars(starButtons, Number.parseInt(ratingInput.value || "5", 10));

  starButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const rating = Number.parseInt(btn.dataset.rating || "5", 10);
      ratingInput.value = String(rating);
      paintStars(starButtons, rating);
    });
  });
}

function paintStars(starButtons, rating) {
  starButtons.forEach((button, idx) => {
    const active = idx < rating;
    button.style.opacity = active ? "1" : "0.3";
    button.style.filter = active ? "brightness(1)" : "brightness(0.6)";
  });
}

function validateContactForm(name, phone, service, message) {
  if (!name) {
    alert("Nama tidak boleh kosong");
    return false;
  }

  const normalized = phone.replace(/\D/g, "");
  const phoneRegex = /^(62|0)\d{9,13}$/;
  if (!phoneRegex.test(normalized)) {
    alert("Format nomor WhatsApp tidak valid. Gunakan 08xx... atau +62xx...");
    return false;
  }

  if (!service) {
    alert("Pilih jenis layanan terlebih dahulu");
    return false;
  }

  if (!message || message.length < 10) {
    alert("Deskripsi kebutuhan minimal 10 karakter");
    return false;
  }

  return true;
}

function validateTestimonialForm(name, message, rating, agree) {
  if (!name) {
    alert("Nama tidak boleh kosong");
    return false;
  }

  if (!message || message.length < 10) {
    alert("Testimoni minimal 10 karakter");
    return false;
  }

  if (Number.parseInt(rating, 10) < 1) {
    alert("Pilih rating terlebih dahulu");
    return false;
  }

  if (!agree) {
    alert("Anda harus menyetujui untuk membagikan testimoni ini");
    return false;
  }

  return true;
}

function generateWhatsAppMessage(data) {
  return `Halo Warung Fotocopy!\n\nSaya ingin melakukan pemesanan:\n\nNama: ${data.name}\nNo. WhatsApp: ${data.phone}\n${data.email ? `Email: ${data.email}\n` : ""}Layanan: ${data.service}\n\nDeskripsi kebutuhan:\n${data.message}\n\nTerima kasih!`;
}

function generateTestimonialMessage(data) {
  const stars = "?".repeat(Number.parseInt(data.rating, 10));
  return `Halo Warung Fotocopy!\n\nSaya ingin berbagi testimoni:\n\nNama: ${data.name}\n${data.company ? `Perusahaan/Institusi: ${data.company}\n` : ""}Rating: ${stars} (${data.rating}/5)\n\nTestimoni:\n${data.message}\n\nTerima kasih!`;
}

function showSuccessMessage(form, message) {
  const successDiv = document.createElement("div");
  successDiv.className =
    "bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded animate-fade-in-up";
  successDiv.innerHTML = `
    <p class="font-bold">Berhasil!</p>
    <p>${message}</p>
  `;

  form.parentNode.insertBefore(successDiv, form);

  setTimeout(() => {
    successDiv.remove();
  }, 3000);
}
