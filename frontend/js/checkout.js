// checkout.js - Checkout summaries, coupon codes validations, address defaults
let checkoutSubtotal = 0;
let checkoutTax = 0;
let appliedDiscount = 0;
let pointsToRedeem = 0;

const loadCheckoutSummary = () => {
  const cart = JSON.parse(localStorage.getItem(getCartKey()) || '[]');
  const itemsContainer = document.getElementById('checkout-items-list');
  if (!itemsContainer) return;

  if (cart.length === 0) {
    window.location.href = 'menu.html';
    return;
  }

  checkoutSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  checkoutTax = Number((checkoutSubtotal * 0.08).toFixed(2));

  itemsContainer.innerHTML = cart.map(item => `
    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.95rem;">
      <span>${item.name} (${item.size}) x ${item.quantity}</span>
      <span>$${(item.unitPrice * item.quantity).toFixed(2)}</span>
    </div>
  `).join('');

  updateTotalsDisplay();
};

const updateTotalsDisplay = () => {
  const total = Number((checkoutSubtotal + checkoutTax - appliedDiscount).toFixed(2));
  
  document.getElementById('checkout-subtotal').innerText = `$${checkoutSubtotal.toFixed(2)}`;
  document.getElementById('checkout-tax').innerText = `$${checkoutTax.toFixed(2)}`;
  document.getElementById('checkout-discount').innerText = `-$${appliedDiscount.toFixed(2)}`;
  document.getElementById('checkout-total').innerText = `$${total.toFixed(2)}`;
};

const handleApplyCoupon = async () => {
  const code = document.getElementById('coupon-input').value;
  const alertDiv = document.getElementById('coupon-alert');
  if (!code) return;

  alertDiv.style.display = 'none';

  try {
    const res = await fetch(`${API_URL}/rewards/offers/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ code })
    });
    const data = await res.json();

    if (data.success) {
      const offer = data.offer;
      if (offer.type === 'Percentage') {
        appliedDiscount = Number((checkoutSubtotal * (offer.value / 100)).toFixed(2));
      } else {
        appliedDiscount = Number(offer.value.toFixed(2));
      }
      alertDiv.className = 'alert alert-success';
      alertDiv.innerText = `Coupon "${offer.code}" applied successfully! Discount: $${appliedDiscount}`;
      alertDiv.style.display = 'block';
      updateTotalsDisplay();
    } else {
      alertDiv.className = 'alert alert-danger';
      alertDiv.innerText = data.message;
      alertDiv.style.display = 'block';
    }
  } catch (error) {
    console.error('Error applying coupon:', error);
  }
};

const handleApplyPoints = () => {
  const ptsInput = document.getElementById('points-input');
  const alertDiv = document.getElementById('points-alert');
  const user = getLoggedUser();
  if (!ptsInput || !user) return;

  const pointsRequested = parseInt(ptsInput.value) || 0;
  alertDiv.style.display = 'none';

  const userPoints = user.loyaltyPoints || 0;
  if (pointsRequested > userPoints) {
    alertDiv.className = 'alert alert-danger';
    alertDiv.innerText = `Insufficient loyalty points. Your balance: ${userPoints} pts.`;
    alertDiv.style.display = 'block';
    return;
  }

  // 10 points = $1 discount
  pointsToRedeem = pointsRequested;
  appliedDiscount = Number((pointsToRedeem * 0.1).toFixed(2));
  alertDiv.className = 'alert alert-success';
  alertDiv.innerText = `Redeemed ${pointsToRedeem} points for $${appliedDiscount.toFixed(2)} discount.`;
  alertDiv.style.display = 'block';
  updateTotalsDisplay();
};

const processCheckoutSubmit = (event) => {
  event.preventDefault();
  const orderType = document.getElementById('order-type').value;
  const address = document.getElementById('checkout-address').value;
  const phone = document.getElementById('checkout-phone').value;
  const tableNumber = document.getElementById('checkout-table').value;

  // Validation
  if (orderType === 'Delivery' && !address) {
    alert('Please enter delivery address.');
    return;
  }
  if (orderType === 'Dine-In' && !tableNumber) {
    alert('Please specify table number.');
    return;
  }

  // Save details to pass to payment page
  const details = {
    orderType,
    address,
    phone,
    tableNumber,
    pointsRedeemed: pointsToRedeem
  };
  localStorage.setItem('checkout_details', JSON.stringify(details));
  window.location.href = 'payment.html';
};

document.addEventListener('DOMContentLoaded', () => {
  const token = getAuthToken();
  if (!token) {
    window.location.href = 'index.html';
    return;
  }

  loadCheckoutSummary();

  const user = getLoggedUser();
  if (user) {
    const addressField = document.getElementById('checkout-address');
    const phoneField = document.getElementById('checkout-phone');
    if (addressField) addressField.value = user.address || '';
    if (phoneField) phoneField.value = user.phone || '';
    
    const ptsBalance = document.getElementById('user-points-balance');
    if (ptsBalance) ptsBalance.innerText = user.loyaltyPoints || 0;
  }

  const checkForm = document.getElementById('checkout-form');
  if (checkForm) checkForm.addEventListener('submit', processCheckoutSubmit);
});
