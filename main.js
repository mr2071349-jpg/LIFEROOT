/* ==========================================================================
   Life Root Ayurveda - Master Interactivity & ARIA Accessibility
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Package Selection Matrix Logic (with ARIA Keyboard Navigation)
  const packCards = Array.from(document.querySelectorAll('.pack-card'));
  const selectedQuantityInput = document.getElementById('selectedQuantity');
  const selectedPriceInput = document.getElementById('selectedPrice');
  const summaryPriceElement = document.getElementById('summaryPrice');

  function selectPackage(card) {
    packCards.forEach(c => {
      c.classList.remove('selected');
      c.setAttribute('aria-checked', 'false');
    });

    card.classList.add('selected');
    card.setAttribute('aria-checked', 'true');

    const qty = card.getAttribute('data-qty');
    const price = card.getAttribute('data-price');

    if (selectedQuantityInput) selectedQuantityInput.value = qty;
    if (selectedPriceInput) selectedPriceInput.value = price;
    if (summaryPriceElement) summaryPriceElement.textContent = `₹${price}`;
  }

  packCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      selectPackage(card);
      // Smooth scroll to checkout form on mobile
      const checkoutPanel = document.getElementById('checkoutPanel');
      if (checkoutPanel && window.innerWidth < 768) {
        checkoutPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    // Keyboard ARIA radio group support
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPackage(card);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = (index + 1) % packCards.length;
        packCards[nextIndex].focus();
        selectPackage(packCards[nextIndex]);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = (index - 1 + packCards.length) % packCards.length;
        packCards[prevIndex].focus();
        selectPackage(packCards[prevIndex]);
      }
    });
  });

  // 2. Checkout Form Handling & WhatsApp Order Dispatch
  const checkoutForm = document.getElementById('checkoutForm');
  const modalBackdrop = document.getElementById('orderModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('customerName').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      const address = document.getElementById('customerAddress').value.trim();
      const pincode = document.getElementById('customerPincode').value.trim();
      const qty = selectedQuantityInput ? selectedQuantityInput.value : '2';
      const price = selectedPriceInput ? selectedPriceInput.value : '899';

      if (!name || !phone || !address || !pincode) {
        alert('कृपया सभी आवश्यक जानकारी दर्ज करें।');
        return;
      }

      // Format clean WhatsApp Message
      const waNumber = '916387742417';
      const message = `🌿 *LIFE ROOT AYURVEDA - NEW ORDER* 🌿\n\n` +
                      `👤 *Name:* ${name}\n` +
                      `📞 *Phone:* ${phone}\n` +
                      `🏠 *Address:* ${address}\n` +
                      `📍 *Pincode:* ${pincode}\n` +
                      `📦 *Package:* ${qty} Bottle(s)\n` +
                      `💰 *Total Price:* ₹${price} (Cash On Delivery)\n\n` +
                      `कृपया मेरा आर्डर कन्फर्म करें।`;

      const encodedMsg = encodeURIComponent(message);
      const waUrl = `https://wa.me/${waNumber}?text=${encodedMsg}`;

      // Open Modal Feedback
      if (modalBackdrop) {
        modalBackdrop.classList.add('active');
      }

      // Launch WhatsApp after short delay
      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 1000);
    });
  }

  if (closeModalBtn && modalBackdrop) {
    closeModalBtn.addEventListener('click', () => {
      modalBackdrop.classList.remove('active');
    });
  }
});
