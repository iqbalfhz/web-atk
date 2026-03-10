// Price calculator functionality

document.addEventListener("DOMContentLoaded", () => {
  initCalculator();
});

function getCalculatorServiceByValue(value) {
  return BUSINESS_CONFIG.services.find(
    (service) => service.id === value || service.name === value,
  );
}

function getServiceIcon(service) {
  return service.icon || service.emoji || "??";
}

function getServiceUnit(service) {
  if (service.priceUnit) {
    const match = service.priceUnit.match(/per\s+(.+)/i);
    return match ? match[1] : service.priceUnit;
  }
  return "unit";
}

function getServiceTurnaround(service) {
  return service.turnaroundTime || service.turnaround || "Menyesuaikan";
}

function getWhatsAppNumber() {
  const socialUrl = BUSINESS_CONFIG?.social?.whatsapp || "";
  const fromSocial = socialUrl.match(/wa\.me\/(\d+)/)?.[1];
  const fromPhone = (BUSINESS_CONFIG?.phone || "").replace(/\D/g, "");
  return fromSocial || fromPhone;
}

function initCalculator() {
  const serviceSelect = document.getElementById("service");
  const quantityInput = document.getElementById("quantity");
  const calculateBtn = document.getElementById("calculate-btn");
  const resultContainer = document.getElementById("result-container");
  const noServiceMsg = document.getElementById("no-service-msg");
  const proceedBtn = document.getElementById("proceed-btn");

  if (!serviceSelect || !quantityInput || !calculateBtn || !resultContainer) {
    return;
  }

  populateServiceDropdown(serviceSelect);

  calculateBtn.addEventListener("click", () => {
    const selectedService = serviceSelect.value;
    const quantity = Number.parseInt(quantityInput.value, 10);

    if (!selectedService) {
      alert("Pilih layanan terlebih dahulu");
      return;
    }

    if (!quantity || quantity < 1) {
      alert("Masukkan jumlah yang valid");
      return;
    }

    calculatePrice(selectedService, quantity, resultContainer, noServiceMsg);
  });

  quantityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      calculateBtn.click();
    }
  });

  serviceSelect.addEventListener("change", () => {
    updateUnitLabel(serviceSelect);
  });

  if (proceedBtn) {
    proceedBtn.addEventListener("click", () => {
      const selectedService = serviceSelect.value;
      const quantity = Number.parseInt(quantityInput.value, 10);

      if (!selectedService || !quantity) {
        alert("Hitung terlebih dahulu");
        return;
      }

      const result = calculatePriceResult(selectedService, quantity);
      if (!result) {
        alert("Gagal menyiapkan data WhatsApp.");
        return;
      }

      const message = generateCalculatorMessage(result);
      openWhatsApp(message);
    });
  }
}

function populateServiceDropdown(select) {
  select.innerHTML = '<option value="">-- Pilih Layanan --</option>';

  BUSINESS_CONFIG.services.forEach((service) => {
    const option = document.createElement("option");
    option.value = service.id || service.name;
    option.textContent = `${getServiceIcon(service)} ${service.name}`;
    select.appendChild(option);
  });
}

function updateUnitLabel(select) {
  const unitLabel = document.getElementById("unit-label");
  if (!unitLabel) return;

  const service = getCalculatorServiceByValue(select.value);
  if (service) {
    unitLabel.textContent = getServiceUnit(service);
  }
}

function calculatePrice(serviceValue, quantity, resultContainer, noServiceMsg) {
  const service = getCalculatorServiceByValue(serviceValue);

  if (!service) {
    alert("Layanan tidak ditemukan");
    return;
  }

  const result = calculatePriceResult(serviceValue, quantity);

  if (!result) {
    alert("Tidak dapat menghitung harga untuk layanan ini");
    return;
  }

  displayCalculatorResult(result, resultContainer, noServiceMsg);
}

function calculatePriceResult(serviceValue, quantity) {
  const service = getCalculatorServiceByValue(serviceValue);

  if (!service) return null;

  const tiers = Array.isArray(service.pricingTiers) ? service.pricingTiers : null;
  let pricePerUnit = Number(service.basePrice || 0);

  if (tiers && tiers.length > 0) {
    const matchedTier = tiers.find((tier) => {
      const tierMax = typeof tier.max === "number" ? tier.max : Number.MAX_SAFE_INTEGER;
      return quantity >= tier.min && quantity <= tierMax;
    });
    if (matchedTier) {
      pricePerUnit = matchedTier.price;
    }
  }

  const hasFixedPrice = pricePerUnit > 0;
  const totalPrice = hasFixedPrice ? pricePerUnit * quantity : 0;

  return {
    serviceId: service.id,
    serviceName: service.name,
    serviceIcon: getServiceIcon(service),
    quantity,
    unit: getServiceUnit(service),
    pricePerUnit,
    totalPrice,
    turnaround: getServiceTurnaround(service),
    discount: calculateDiscount(totalPrice),
    hasFixedPrice,
    priceLabel: service.priceUnit || "Harga menyesuaikan",
  };
}

function calculateDiscount(totalPrice) {
  if (totalPrice > 100000) {
    const discountPercent = 10;
    const discountAmount = Math.round((totalPrice * discountPercent) / 100);
    const finalPrice = totalPrice - discountAmount;

    return {
      applied: true,
      percent: discountPercent,
      amount: discountAmount,
      finalPrice,
    };
  }

  return {
    applied: false,
    percent: 0,
    amount: 0,
    finalPrice: totalPrice,
  };
}

function displayCalculatorResult(result, resultContainer, noServiceMsg) {
  if (noServiceMsg) {
    noServiceMsg.classList.add("hidden");
  }

  const formatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });

  let html = `
    <div class="result-card space-y-4">
      <h3 class="text-2xl font-bold text-accent-900">${result.serviceIcon} ${result.serviceName}</h3>
      <div class="border-t border-accent-200 pt-4 space-y-3">
        <div class="flex justify-between items-center">
          <span class="text-accent-600">Jumlah:</span>
          <span class="font-semibold text-lg">${result.quantity} ${result.unit}</span>
        </div>
  `;

  if (!result.hasFixedPrice) {
    html += `
        <div class="bg-yellow-50 p-3 rounded-lg text-left">
          <p class="text-sm text-yellow-800"><strong>Catatan:</strong> Layanan ini memiliki harga variatif (${result.priceLabel}). Silakan lanjut ke WhatsApp untuk penawaran final.</p>
        </div>
      </div>
    </div>
    `;
    resultContainer.innerHTML = html;
    resultContainer.classList.remove("hidden");
    return;
  }

  html += `
        <div class="flex justify-between items-center">
          <span class="text-accent-600">Harga per ${result.unit}:</span>
          <span class="font-semibold">${formatter.format(result.pricePerUnit)}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-accent-600">Subtotal:</span>
          <span class="font-semibold">${formatter.format(result.totalPrice)}</span>
        </div>
  `;

  if (result.discount.applied) {
    html += `
      <div class="bg-green-50 p-3 rounded-lg">
        <div class="flex justify-between items-center mb-2">
          <span class="text-accent-600">Diskon ${result.discount.percent}%:</span>
          <span class="font-semibold text-green-600">-${formatter.format(result.discount.amount)}</span>
        </div>
      </div>
    `;
  }

  html += `
        <div class="border-t border-accent-200 pt-4 flex justify-between items-center">
          <span class="text-xl font-bold text-accent-900">Total:</span>
          <span class="text-3xl font-bold text-primary-500">${formatter.format(result.discount.finalPrice)}</span>
        </div>
        <div class="bg-blue-50 p-3 rounded-lg mt-4">
          <p class="text-sm text-blue-700"><strong>?? Estimasi:</strong> ${result.turnaround}</p>
        </div>
        <p class="text-xs text-accent-500 italic text-center">*Harga final dikonfirmasi setelah konsultasi dengan tim kami</p>
      </div>
    </div>
  `;

  resultContainer.innerHTML = html;
  resultContainer.classList.remove("hidden");
}

function generateCalculatorMessage(result) {
  const formatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });

  if (!result.hasFixedPrice) {
    return `Halo Warung Fotocopy!\n\nSaya ingin konsultasi harga untuk layanan:\n- ${result.serviceName}\n- Jumlah: ${result.quantity} ${result.unit}\n\nMohon dibantu penawaran harga final. Terima kasih!`;
  }

  return `Halo Warung Fotocopy!\n\nSaya tertarik dengan layanan:\n- ${result.serviceName}\n- Jumlah: ${result.quantity} ${result.unit}\n- Estimasi total: ${formatter.format(result.discount.finalPrice)}\n- Estimasi waktu: ${result.turnaround}\n\nMohon konfirmasi harga final dan ketersediaan. Terima kasih!`;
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
