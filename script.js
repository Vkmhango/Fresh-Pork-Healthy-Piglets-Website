// Icons (from the Lucide icon set, ISC licence)
const ICONS = {"sprout":"<path d=\"M7 20h10\"/><path d=\"M10 20c5.5-2.5.8-6.4 3-10\"/><path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\"/><path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\"/>","clipboard-check":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","shopping-bag":"<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/><path d=\"M3 6h18\"/><path d=\"M16 10a4 4 0 0 1-8 0\"/>","menu":"<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>","message-circle":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>","arrow-down-right":"<path d=\"m7 7 10 10\"/><path d=\"M17 7v10H7\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","award":"<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\"/><circle cx=\"12\" cy=\"8\" r=\"6\"/>","syringe":"<path d=\"m18 2 4 4\"/><path d=\"m17 7 3-3\"/><path d=\"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5\"/><path d=\"m9 11 4 4\"/><path d=\"m5 19-3 3\"/><path d=\"m14 4 6 6\"/>","banknote":"<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>","truck":"<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"/><path d=\"M15 18H9\"/><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/>","shopping-cart":"<circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"19\" cy=\"21\" r=\"1\"/><path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","snowflake":"<line x1=\"2\" x2=\"22\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"22\"/><path d=\"m20 16-4-4 4-4\"/><path d=\"m4 8 4 4-4 4\"/><path d=\"m16 4-4 4-4-4\"/><path d=\"m8 20 4-4 4 4\"/>","message-square":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","phone":"<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>","arrow-left":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","store":"<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\"/><path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"/><path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\"/><path d=\"M2 7h20\"/><path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\"/>","check-circle-2":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","check-circle":"<path d=\"M21.801 10A10 10 0 1 1 17 3.335\"/><path d=\"m9 11 3 3L22 4\"/>"};
const lucide = { createIcons() {
  document.querySelectorAll('i[data-lucide]').forEach(el => {
    const body = ICONS[el.dataset.lucide];
    if (body) el.outerHTML = '<svg class="' + el.className + '" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  });
} };

    // Replace with your live Lilongwe business WhatsApp number (international format, no +)
    // CHANGE THIS to the real number (country code, no + or spaces). Calls and displayed numbers follow it.
    const WHATSAPP_NUMBER = '265999000000';
    const PHONE_TEXT = '+' + WHATSAPP_NUMBER.replace(/(\d{3})(\d{3})(\d{3})(\d+)/, '$1 $2 $3 $4');
    document.querySelectorAll('a[href^="tel:"]').forEach(a => a.href = 'tel:+' + WHATSAPP_NUMBER);
    document.querySelectorAll('.phone-text').forEach(el => el.textContent = PHONE_TEXT);

    // Product catalog for search
    const SEARCH_CATALOG = [
      { name: 'Pork Chops (per kg)', category: 'Fresh Pork', price: 9500, section: 'fresh-pork' },
      { name: 'Belly / Ribs (per kg)', category: 'Fresh Pork', price: 10000, section: 'fresh-pork' },
      { name: 'Pork Shoulder (per kg)', category: 'Fresh Pork', price: 8800, section: 'fresh-pork' },
      { name: 'Mince / Sausages (per kg)', category: 'Fresh Pork', price: 8500, section: 'fresh-pork' },
      { name: 'Half Pork Carcass (~30-35kg)', category: 'Fresh Pork', price: 245000, section: 'fresh-pork' },
      { name: 'Whole Pig (~60-75kg)', category: 'Fresh Pork', price: 460000, section: 'fresh-pork' },
      { name: 'Strong Weaners (Large White / Landrace)', category: 'Healthy Piglets', price: 75000, section: 'healthy-piglets' },
      { name: 'Breeding Stock (Gilts & Boars)', category: 'Healthy Piglets', price: 145000, section: 'healthy-piglets' }
    ];

    let cart = [];
    try { const saved = JSON.parse(localStorage.getItem('crevo-cart')); if (Array.isArray(saved)) cart = saved; } catch (e) {}

    // Format Malawian Kwacha
    function formatMWK(amount) {
      return 'MWK ' + Number(amount).toLocaleString('en-US');
    }

    // Toast feedback
    function showToast(message) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = message;
      toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
      setTimeout(() => {
        toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
      }, 2400);
    }

    // Local card quantity stepper
    function adjustLocalQty(elId, delta) {
      const el = document.getElementById(elId);
      const val = Math.max(1, parseInt(el.textContent, 10) + delta);
      el.textContent = val;
    }

    // Update Retail Cut price display on dropdown change
    function updateCutPrice() {
      const sel = document.getElementById('cut-selector');
      const price = sel.options[sel.selectedIndex].dataset.price;
      document.getElementById('cut-price-display').innerHTML = `${formatMWK(price)}<span class="text-xs font-semibold text-forest/60">/kg</span>`;
    }

    // Add selected Retail Cut to cart
    function addRetailCutToCart() {
      const sel = document.getElementById('cut-selector');
      const opt = sel.options[sel.selectedIndex];
      const cutName = opt.value;
      const price = parseInt(opt.dataset.price, 10);
      const qty = parseInt(document.getElementById('cut-qty').textContent, 10);
      const id = 'cut-' + cutName.toLowerCase().replace(/[^a-z0-9]/g, '-');

      pushToCart({
        id,
        name: `${cutName} (per kg)`,
        price,
        qty,
        category: 'Fresh Pork',
        image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80'
      });
      document.getElementById('cut-qty').textContent = '1';
    }

    // Add general product card to cart
    function addProductToCart(id, name, price, qtyElId, category, image) {
      const qty = parseInt(document.getElementById(qtyElId).textContent, 10);
      pushToCart({ id, name, price, qty, category, image });
      document.getElementById(qtyElId).textContent = '1';
    }

    function pushToCart(item) {
      const existing = cart.find(i => i.id === item.id);
      if (existing) {
        existing.qty += item.qty;
      } else {
        cart.push(item);
      }
      renderCart();
      showToast(`Added ${item.name} to cart`);
    }

    function updateCartQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
      }
      renderCart();
    }

    function removeFromCart(id) {
      cart = cart.filter(i => i.id !== id);
      renderCart();
    }

    function getCartSubtotal() {
      return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    }

    function getSelectedDeliveryFee() {
      const fulfillmentEl = document.querySelector('input[name="fulfillment"]:checked');
      if (fulfillmentEl && fulfillmentEl.value === 'pickup') return 0;
      const areaSel = document.getElementById('cust-area');
      return parseInt(areaSel.options[areaSel.selectedIndex].dataset.fee, 10);
    }

    function syncAreaFromDrawer() {
      const drawerArea = document.getElementById('drawer-area');
      const custArea = document.getElementById('cust-area');
      custArea.value = drawerArea.value;
      renderCart();
    }

    function renderCart() {
      try { localStorage.setItem('crevo-cart', JSON.stringify(cart)); } catch (e) {}
      const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById('cart-count-badge').textContent = totalItems;

      const container = document.getElementById('cart-items-container');
      if (cart.length === 0) {
        container.innerHTML = `
          <div class="text-center py-12 px-4">
            <div class="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-3 text-forest/40 border border-forest/10">
              <i data-lucide="shopping-bag" class="w-7 h-7"></i>
            </div>
            <p class="font-bold text-forest">Your cart is empty</p>
            <p class="text-xs text-forest/60 mt-1">Add fresh pork cuts, carcasses, or healthy piglets to get started.</p>
          </div>`;
      } else {
        container.innerHTML = cart.map(item => `
          <div class="bg-white rounded-2xl p-3.5 border border-forest/10 flex gap-3 items-center shadow-sm">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream" />
            <div class="flex-1 min-w-0">
              <p class="text-xs font-bold text-terracotta">${item.category}</p>
              <p class="text-sm font-bold text-forest truncate">${item.name}</p>
              <p class="text-xs font-semibold text-forest/75">${formatMWK(item.price * item.qty)}</p>
              <div class="mt-2 flex items-center gap-2">
                <button onclick="updateCartQty('${item.id}', -1)" class="w-6 h-6 rounded-md bg-cream hover:bg-forest hover:text-white font-bold text-xs">-</button>
                <span class="text-xs font-bold w-5 text-center">${item.qty}</span>
                <button onclick="updateCartQty('${item.id}', 1)" class="w-6 h-6 rounded-md bg-cream hover:bg-forest hover:text-white font-bold text-xs">+</button>
                <button onclick="removeFromCart('${item.id}')" class="ml-auto text-xs text-red-600 hover:underline font-semibold">Remove</button>
              </div>
            </div>
          </div>
        `).join('');
      }

      const subtotal = getCartSubtotal();
      const drawerAreaSel = document.getElementById('drawer-area');
      const drawerFee = parseInt(drawerAreaSel.options[drawerAreaSel.selectedIndex].dataset.fee, 10);

      document.getElementById('drawer-subtotal').textContent = formatMWK(subtotal);
      document.getElementById('drawer-delivery').textContent = formatMWK(subtotal > 0 ? drawerFee : 0);

      updateCheckoutSummary();
      lucide.createIcons();
    }

    function updateCheckoutSummary() {
      const fulfillmentEl = document.querySelector('input[name="fulfillment"]:checked');
      const deliveryFields = document.getElementById('delivery-fields');
      if (fulfillmentEl && fulfillmentEl.value === 'pickup') {
        deliveryFields.classList.add('hidden');
      } else {
        deliveryFields.classList.remove('hidden');
      }

      const listEl = document.getElementById('checkout-items-list');
      if (cart.length === 0) {
        listEl.innerHTML = `<p class="text-sm text-forest/60 italic py-4 text-center">No items added yet. You can still submit a direct inquiry or add items from the store.</p>`;
      } else {
        listEl.innerHTML = cart.map(item => `
          <div class="flex justify-between items-center text-sm bg-cream/60 rounded-xl p-3">
            <div>
              <p class="font-bold text-forest">${item.name}</p>
              <p class="text-xs text-forest/65">Qty: ${item.qty} × ${formatMWK(item.price)}</p>
            </div>
            <span class="font-bold text-forest">${formatMWK(item.price * item.qty)}</span>
          </div>
        `).join('');
      }

      const subtotal = getCartSubtotal();
      const fee = subtotal > 0 ? getSelectedDeliveryFee() : 0;
      document.getElementById('checkout-subtotal').textContent = formatMWK(subtotal);
      document.getElementById('checkout-delivery-fee').textContent = fee === 0 ? 'Free' : formatMWK(fee);
      document.getElementById('checkout-total').textContent = formatMWK(subtotal + fee);
    }

    // Drawer Toggle
    function toggleCartDrawer() {
      const drawer = document.getElementById('cart-drawer');
      const backdrop = document.getElementById('cart-backdrop');
      const isClosed = drawer.classList.contains('translate-x-full');
      if (isClosed) {
        drawer.classList.remove('translate-x-full');
        backdrop.classList.remove('hidden');
      } else {
        drawer.classList.add('translate-x-full');
        backdrop.classList.add('hidden');
      }
    }

    function toggleMobileMenu() {
      document.getElementById('mobile-menu').classList.toggle('hidden');
    }

    // View Switcher (Home vs Full Order Page)
    function switchView(view, anchorId) {
      const homeView = document.getElementById('home-view');
      const orderView = document.getElementById('order-view');
      if (view === 'order') {
        homeView.classList.add('hidden');
        orderView.classList.remove('hidden');
        document.getElementById('order-form-container').classList.remove('hidden');
        document.getElementById('order-confirmation').classList.add('hidden');
        updateCheckoutSummary();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        orderView.classList.add('hidden');
        homeView.classList.remove('hidden');
        if (anchorId) {
          setTimeout(() => scrollToSection(anchorId), 60);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    }

    function scrollToSection(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    // WhatsApp Helpers
    function openWhatsAppGeneral(topic) {
      let msg = `Hello CREVO Farm Fresh! I would like to inquire about *${topic}* in Lilongwe.`;
      if (cart.length > 0 && topic === 'Fresh Pork') {
        const lines = cart.map(i => `• ${i.name} x${i.qty} (${formatMWK(i.price * i.qty)})`).join('\n');
        msg = `Hello CREVO Farm Fresh! I would like to order:\n${lines}\n\nSubtotal: ${formatMWK(getCartSubtotal())}\nPlease confirm availability & delivery in Lilongwe.`;
      }
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    }

    function orderCartViaWhatsApp() {
      if (cart.length === 0) {
        openWhatsAppGeneral('Fresh Pork & Piglets');
        return;
      }
      const lines = cart.map(i => `• ${i.name} x${i.qty} — ${formatMWK(i.price * i.qty)}`).join('\n');
      const area = document.getElementById('drawer-area').value;
      const msg = `Hello CREVO Farm Fresh! I would like to place an order:\n\n${lines}\n\nSubtotal: ${formatMWK(getCartSubtotal())}\nLilongwe Area: ${area}\nPlease confirm total & delivery time.`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    }

    // Full Order Form Submit
    function handleOrderSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('cust-name').value.trim();
      const phone = document.getElementById('cust-phone').value.trim();
      const fulfillment = document.querySelector('input[name="fulfillment"]:checked').value;
      const area = document.getElementById('cust-area').value;
      const address = document.getElementById('cust-address').value.trim() || 'Not specified';
      const datetime = document.getElementById('cust-datetime').value.trim() || 'Earliest available';
      const payment = document.getElementById('cust-payment').value;
      const notes = document.getElementById('cust-notes').value.trim() || 'None';
      const ref = 'CRV-2026-' + Math.floor(1000 + Math.random() * 9000);

      const itemsText = cart.length > 0
        ? cart.map(i => `• ${i.name} x${i.qty} — ${formatMWK(i.price * i.qty)}`).join('\n')
        : '• Direct inquiry (no items in cart yet)';

      const subtotal = getCartSubtotal();
      const fee = subtotal > 0 ? getSelectedDeliveryFee() : 0;
      const total = subtotal + fee;

      const message = `*NEW ORDER — ${ref}*\nCREVO Farm Fresh (Lilongwe)\n\n` +
        `*Customer:* ${name}\n*Phone:* ${phone}\n` +
        `*Method:* ${fulfillment === 'pickup' ? 'Farm Pickup (Free)' : `Delivery to ${area} (${address})`}\n` +
        `*Preferred Time:* ${datetime}\n*Payment:* ${payment}\n\n` +
        `*Items:*\n${itemsText}\n\n` +
        `*Subtotal:* ${formatMWK(subtotal)}\n*Delivery:* ${formatMWK(fee)}\n*Total:* ${formatMWK(total)}\n` +
        `*Notes:* ${notes}`;

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      document.getElementById('order-ref-number').textContent = ref;
      document.getElementById('confirm-whatsapp-link').href = waUrl;
      document.getElementById('order-form-container').classList.add('hidden');
      document.getElementById('order-confirmation').classList.remove('hidden');

      window.open(waUrl, '_blank');
    }

    function resetAfterOrder() {
      cart = [];
      renderCart();
      document.getElementById('checkout-form').reset();
      switchView('home');
    }

    // Search Modal
    function toggleSearchModal() {
      const modal = document.getElementById('search-modal');
      modal.classList.toggle('hidden');
      if (!modal.classList.contains('hidden')) {
        document.getElementById('search-input').focus();
        filterSearchResults();
      }
    }

    function filterSearchResults() {
      const q = document.getElementById('search-input').value.toLowerCase();
      const matches = SEARCH_CATALOG.filter(item =>
        item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      );
      const container = document.getElementById('search-results');
      if (matches.length === 0) {
        container.innerHTML = `<p class="text-sm text-forest/60 p-4 text-center">No matching products found.</p>`;
        return;
      }
      container.innerHTML = matches.map(m => `
        <button onclick="toggleSearchModal(); switchView('home', '${m.section}')" class="w-full text-left p-3 rounded-xl hover:bg-cream flex items-center justify-between transition">
          <div>
            <p class="text-sm font-bold text-forest">${m.name}</p>
            <p class="text-xs text-terracotta font-semibold">${m.category}</p>
          </div>
          <span class="text-xs font-bold text-forest">${formatMWK(m.price)}</span>
        </button>
      `).join('');
    }

    // Initialize on load
    document.addEventListener('DOMContentLoaded', () => {
      renderCart();
      lucide.createIcons();
    });
  