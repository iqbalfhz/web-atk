// Main interactivity and navigation handlers

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initBusinessHoursWidget();
  initPromoBanner();
  initSmoothScroll();
});

function getWhatsAppNumber() {
  const socialUrl = BUSINESS_CONFIG?.social?.whatsapp || "";
  const fromSocial = socialUrl.match(/wa\.me\/(\d+)/)?.[1];
  const fromPhone = (BUSINESS_CONFIG?.phone || "").replace(/\D/g, "");
  return fromSocial || fromPhone;
}

function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("hidden");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.add("hidden"));
  });
}

function initBusinessHoursWidget() {
  const hoursElements = document.querySelectorAll("[data-hours-widget]");
  if (!hoursElements.length) return;

  const refresh = () => {
    const status = typeof getBusinessHoursStatus === "function"
      ? getBusinessHoursStatus()
      : { isOpen: false, status: "Tutup", hours: BUSINESS_CONFIG?.businessHoursText || "" };

    hoursElements.forEach((element) => {
      if (status.isOpen) {
        element.innerHTML = `
          <div class="inline-block bg-green-100 px-4 py-2 rounded-lg">
            <span class="text-green-700 font-bold">?? BUKA</span>
            <p class="text-sm text-green-700 mt-1">${status.hours || BUSINESS_CONFIG?.businessHoursText || ""}</p>
          </div>
        `;
      } else {
        element.innerHTML = `
          <div class="inline-block bg-red-100 px-4 py-2 rounded-lg">
            <span class="text-red-700 font-bold">?? TUTUP</span>
            <p class="text-sm text-red-700 mt-1">${status.next || status.hours || BUSINESS_CONFIG?.businessHoursText || ""}</p>
          </div>
        `;
      }
    });
  };

  refresh();
  setInterval(refresh, 60000);
}

function initPromoBanner() {
  const promoBanner = document.getElementById("promo-banner");
  const closePromoBtn = document.getElementById("close-promo");
  if (!promoBanner) return;

  const promoTextElement = promoBanner.querySelector("p");
  if (BUSINESS_CONFIG?.promoBanner?.active === false) {
    promoBanner.style.display = "none";
    return;
  }
  if (promoTextElement && BUSINESS_CONFIG?.promoBanner?.text) {
    promoTextElement.textContent = BUSINESS_CONFIG.promoBanner.text;
  }

  if (sessionStorage.getItem("promo-dismissed")) {
    promoBanner.style.display = "none";
  }

  closePromoBtn?.addEventListener("click", () => {
    promoBanner.style.display = "none";
    sessionStorage.setItem("promo-dismissed", "true");
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href")?.substring(1);
      if (!targetId) return;
      const targetElement = document.getElementById(targetId);
      if (!targetElement) return;

      e.preventDefault();
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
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
