// orders.js - Lists historical orders and processes live tracking views
const fetchOrderHistory = async () => {
  const container = document.getElementById('orders-history-container');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/orders/history`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();

    if (data.success) {
      const orders = data.orders;
      if (orders.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--gray); padding: 2rem 0;">You have not placed any orders yet.</p>`;
        return;
      }

      container.innerHTML = orders.map(order => `
        <div class="list-item" style="background: var(--white); border-radius: var(--radius-sm); margin-bottom: 1rem; padding: 1.2rem;">
          <div>
            <h4 style="font-family: var(--font-body); font-size: 1.1rem;">Order #${order._id.substr(-6)}</h4>
            <p style="font-size: 0.85rem; color: var(--gray);">${new Date(order.createdAt).toLocaleDateString()} at ${new Date(order.createdAt).toLocaleTimeString()}</p>
            <p style="font-size: 0.9rem; font-weight: 500;">Type: ${order.orderType} | Total: <span style="color: var(--primary); font-weight: 700;">$${order.total.toFixed(2)}</span></p>
          </div>
          <div style="text-align: right; display: flex; flex-direction: column; gap: 0.5rem; align-items: flex-end;">
            <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span>
            <a href="trackOrder.html?id=${order._id}" class="btn btn-secondary" style="padding: 0.3rem 0.8rem; font-size: 0.8rem;">Track Order</a>
          </div>
        </div>
      `).join('');
    }
  } catch (error) {
    console.error('Error fetching orders:', error);
  }
};

const trackOrderLive = async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const orderId = urlParams.get('id');
  if (!orderId) return;

  const container = document.getElementById('live-tracking-panel');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/orders/${orderId}`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();

    if (data.success) {
      const order = data.order;
      
      // Update tracking visual board status indicators
      let statusStep = 1;
      if (order.status === 'Preparing') statusStep = 2;
      if (order.status === 'Ready') statusStep = 3;
      if (order.status === 'Dispatched') statusStep = 4;
      if (order.status === 'Completed') statusStep = 5;
      if (order.status === 'Cancelled') statusStep = -1;

      let stepsHtml = '';
      if (statusStep === -1) {
        stepsHtml = `<div class="alert alert-danger" style="display:block; text-align:center;">This order has been Cancelled.</div>`;
      } else {
        stepsHtml = `
          <div style="display: flex; justify-content: space-between; position: relative; margin-bottom: 2rem;">
            <div style="text-align: center; flex: 1;">
              <div style="width: 35px; height: 35px; border-radius: 50%; background: ${statusStep >= 1 ? 'var(--primary)' : '#ddd'}; color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.5rem; font-weight: 600;">1</div>
              <span style="font-size: 0.8rem; font-weight: 500;">Placed</span>
            </div>
            <div style="text-align: center; flex: 1;">
              <div style="width: 35px; height: 35px; border-radius: 50%; background: ${statusStep >= 2 ? 'var(--primary)' : '#ddd'}; color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.5rem; font-weight: 600;">2</div>
              <span style="font-size: 0.8rem; font-weight: 500;">Preparing</span>
            </div>
            <div style="text-align: center; flex: 1;">
              <div style="width: 35px; height: 35px; border-radius: 50%; background: ${statusStep >= 3 ? 'var(--primary)' : '#ddd'}; color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.5rem; font-weight: 600;">3</div>
              <span style="font-size: 0.8rem; font-weight: 500;">Ready</span>
            </div>
            <div style="text-align: center; flex: 1;">
              <div style="width: 35px; height: 35px; border-radius: 50%; background: ${statusStep >= 4 ? 'var(--primary)' : '#ddd'}; color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.5rem; font-weight: 600;">4</div>
              <span style="font-size: 0.8rem; font-weight: 500;">Out</span>
            </div>
            <div style="text-align: center; flex: 1;">
              <div style="width: 35px; height: 35px; border-radius: 50%; background: ${statusStep >= 5 ? 'var(--primary)' : '#ddd'}; color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.5rem; font-weight: 600;">5</div>
              <span style="font-size: 0.8rem; font-weight: 500;">Complete</span>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <h3 style="margin-bottom:1.5rem;">Order #${order._id.substr(-6)} Status: <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></h3>
        ${stepsHtml}
        <div style="background: var(--light); padding: 1.5rem; border-radius: var(--radius); margin-top: 1.5rem;">
          <h4 style="margin-bottom:0.8rem;">Fulfillment details:</h4>
          <p><strong>Order Type:</strong> ${order.orderType}</p>
          <p><strong>Total Bill:</strong> $${order.total.toFixed(2)}</p>
          <p><strong>Payment Status:</strong> ${order.paymentStatus}</p>
          ${order.deliveryAddress ? `<p><strong>Address:</strong> ${order.deliveryAddress}</p>` : ''}
          ${order.tableNumber ? `<p><strong>Table Number:</strong> ${order.tableNumber}</p>` : ''}
        </div>
      `;
    }
  } catch (error) {
    console.error('Error tracking order status:', error);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const token = getAuthToken();
  if (!token) return;

  fetchOrderHistory();
  trackOrderLive();

  // If on track order page, poll for live updates every 10 seconds
  if (window.location.pathname.includes('trackOrder.html')) {
    setInterval(trackOrderLive, 10000);
  }
});
