// cart.js - Handles cart storage in localStorage, item calculations, and quantities
const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
const saveCart = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
};

const renderCartItems = () => {
  const container = document.getElementById('cart-items-container');
  const summaryContainer = document.getElementById('cart-summary');
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem 0;">
        <span style="font-size: 2.2rem;">🛒</span>
        <p style="margin: 0.8rem 0; color: var(--gray); font-size:0.85rem;">Your shopping cart is empty.</p>
        <a href="menu.html" class="btn btn-primary" style="padding:0.4rem 1rem; font-size:0.8rem;">Browse Menu</a>
      </div>
    `;
    if (summaryContainer) summaryContainer.style.display = 'none';
    return;
  }

  if (summaryContainer) summaryContainer.style.display = 'block';

  // Map of category/item default images to support visual thumbnails matching mockup
  const defaultImages = {
    'Vanilla Bean Latte': 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=150',
    'Nitro Cold Brew': 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=150',
    'Salted Caramel Croissant': 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=150',
    'Matcha Green Tea Latte': 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=150',
    'Ethiopian Single Origin': 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=150',
    'Double Chocolate Muffin': 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?q=80&w=150'
  };

  container.innerHTML = cart.map((item, index) => {
    const thumbUrl = defaultImages[item.name] || 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=150';
    return `
      <div style="display: flex; gap: 0.8rem; align-items: center; padding: 0.8rem 0; border-bottom: 1px solid var(--gray-light);">
        <img src="${item.imageUrl || thumbUrl}" alt="${item.name}" style="width: 48px; height: 48px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--gray-light);">
        <div style="flex: 1; min-width: 0;">
          <h5 style="margin: 0; font-size: 0.85rem; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.name}</h5>
          <p style="margin: 0.1rem 0; font-size: 0.75rem; color: var(--gray);">Standard • ${item.size}</p>
          <span style="font-weight: 700; color: var(--primary); font-size: 0.85rem;">$${(item.unitPrice * item.quantity).toFixed(2)}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.4rem; background: var(--gray-light); padding: 0.2rem 0.4rem; border-radius: 50px; font-size:0.75rem;">
          <button onclick="updateQty(${index}, -1)" style="border: none; background: none; cursor: pointer; padding: 0 0.1rem; font-weight:700;">-</button>
          <span style="font-weight: 700; min-width: 12px; text-align: center;">${item.quantity}</span>
          <button onclick="updateQty(${index}, 1)" style="border: none; background: none; cursor: pointer; padding: 0 0.1rem; font-weight:700;">+</button>
        </div>
        <button onclick="removeItem(${index})" style="border: none; background: none; color: var(--danger); font-size: 1rem; cursor: pointer; padding: 0 0.2rem;">×</button>
      </div>
    `;
  }).join('');

  calculateTotals();
};

const updateQty = (index, delta) => {
  const cart = getCart();
  cart[index].quantity = Math.max(1, cart[index].quantity + delta);
  saveCart(cart);
  renderCartItems();
};

const removeItem = (index) => {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCartItems();
};

const calculateTotals = () => {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% Cafe Tax
  const total = subtotal + tax;

  const subEl = document.getElementById('summary-subtotal');
  const taxEl = document.getElementById('summary-tax');
  const totEl = document.getElementById('summary-total');

  if (subEl) subEl.innerText = `$${subtotal.toFixed(2)}`;
  if (taxEl) taxEl.innerText = `$${tax.toFixed(2)}`;
  if (totEl) totEl.innerText = `$${total.toFixed(2)}`;
};

document.addEventListener('DOMContentLoaded', renderCartItems);
