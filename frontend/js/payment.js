// payment.js - Simulates payments transactions and saves completed orders to backend
const processPaymentSubmit = async (event) => {
  event.preventDefault();
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
  const payBtn = document.getElementById('pay-submit-btn');
  if (payBtn) {
    payBtn.disabled = true;
    payBtn.innerText = 'Processing secure payment... 🔒';
  }

  // Load cart and checkout specifications
  const cart = JSON.parse(localStorage.getItem(getCartKey()) || '[]');
  const details = JSON.parse(localStorage.getItem('checkout_details') || '{}');

  const payload = {
    items: cart.map(item => ({
      menuItemId: item._id,
      name: item.name,
      quantity: item.quantity,
      size: item.size,
      customizations: item.customizations,
      unitPrice: item.unitPrice
    })),
    orderType: details.orderType,
    deliveryAddress: details.address,
    contactPhone: details.phone,
    tableNumber: details.tableNumber,
    pointsToRedeem: details.pointsRedeemed || 0,
    paymentMethod
  };

  try {
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (data.success) {
      // Clear shopping cart and temporary checkout values
      localStorage.removeItem(getCartKey());
      localStorage.removeItem('checkout_details');
      updateCartBadge();

      // Cache details for confirmation view
      localStorage.setItem('last_completed_order', JSON.stringify(data.order));
      window.location.href = 'orderConfirmation.html';
    } else {
      alert(data.message || 'Payment processing failed.');
      if (payBtn) {
        payBtn.disabled = false;
        payBtn.innerText = 'Confirm & Pay Now';
      }
    }
  } catch (error) {
    console.error('Checkout error:', error);
    alert('Payment connection timed out. Please try again.');
    if (payBtn) {
      payBtn.disabled = false;
      payBtn.innerText = 'Confirm & Pay Now';
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const token = getAuthToken();
  if (!token) {
    window.location.href = 'index.html';
    return;
  }

  const payForm = document.getElementById('payment-form');
  if (payForm) payForm.addEventListener('submit', processPaymentSubmit);

  // Pre-fill payment total summary
  const cart = JSON.parse(localStorage.getItem(getCartKey()) || '[]');
  const details = JSON.parse(localStorage.getItem('checkout_details') || '{}');
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const tax = subtotal * 0.08;
  const discount = (details.pointsRedeemed || 0) * 0.1;
  const finalTotal = Math.max(0, subtotal + tax - discount);
  
  const paymentTotalEl = document.getElementById('payment-total-amount');
  if (paymentTotalEl) paymentTotalEl.innerText = `$${finalTotal.toFixed(2)}`;
});
