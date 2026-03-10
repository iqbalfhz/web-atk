// WhatsApp floating widget

document.addEventListener("DOMContentLoaded", () => {
  createWhatsAppWidget();
});

function getWhatsAppNumber() {
  const socialUrl = BUSINESS_CONFIG?.social?.whatsapp || "";
  const fromSocial = socialUrl.match(/wa\.me\/(\d+)/)?.[1];
  const fromPhone = (BUSINESS_CONFIG?.phone || "").replace(/\D/g, "");
  return fromSocial || fromPhone;
}

function createWhatsAppWidget() {
  if (document.getElementById("whatsapp-widget")) return;

  const waNumber = getWhatsAppNumber();
  if (!waNumber) return;

  const widget = document.createElement("div");
  widget.id = "whatsapp-widget";
  widget.className = "fixed bottom-6 right-6 z-40";
  widget.innerHTML = `
    <div id="whatsapp-menu" class="hidden absolute bottom-16 right-0 bg-white rounded-lg shadow-xl p-4 w-52 space-y-2 border border-accent-200">
      <h3 class="font-bold text-accent-900 mb-2">Hubungi Kami</h3>
      <a href="https://wa.me/${waNumber}" target="_blank" class="block w-full text-left px-4 py-2 bg-green-50 text-green-700 rounded hover:bg-green-100">
        Chat Sekarang
      </a>
      <a href="https://wa.me/${waNumber}?text=Saya%20ingin%20mengetahui%20estimasi%20harga" target="_blank" class="block w-full text-left px-4 py-2 bg-blue-50 text-blue-700 rounded hover:bg-blue-100">
        Estimasi Harga
      </a>
      <a href="./contact.html" class="block w-full text-left px-4 py-2 bg-amber-50 text-amber-700 rounded hover:bg-amber-100">
        Form Pemesanan
      </a>
    </div>

    <button id="whatsapp-toggle" class="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-transform transform hover:scale-110" aria-label="Buka menu WhatsApp">
      <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
      </svg>
    </button>
  `;

  document.body.appendChild(widget);
  initWhatsAppWidgetEvents();
}

function initWhatsAppWidgetEvents() {
  const toggle = document.getElementById("whatsapp-toggle");
  const menu = document.getElementById("whatsapp-menu");

  if (!toggle || !menu) return;

  if (sessionStorage.getItem("whatsapp-menu-hidden") === "true") {
    menu.classList.add("hidden");
  }

  toggle.addEventListener("click", () => {
    menu.classList.toggle("hidden");
    if (menu.classList.contains("hidden")) {
      sessionStorage.setItem("whatsapp-menu-hidden", "true");
    } else {
      sessionStorage.removeItem("whatsapp-menu-hidden");
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#whatsapp-widget")) {
      menu.classList.add("hidden");
      sessionStorage.setItem("whatsapp-menu-hidden", "true");
    }
  });

  animateWhatsAppWidget();
}

function animateWhatsAppWidget() {
  const toggle = document.getElementById("whatsapp-toggle");
  if (!toggle) return;

  toggle.style.animation = "pulse 3s infinite";

  let inactivityTimer;
  document.addEventListener("click", () => {
    clearTimeout(inactivityTimer);
    toggle.style.animation = "none";

    inactivityTimer = setTimeout(() => {
      toggle.style.animation = "pulse 3s infinite";
    }, 5000);
  });
}
