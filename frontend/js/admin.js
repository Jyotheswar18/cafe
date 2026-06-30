// admin.js - Handle administrative functions (CRUDs on menu/inventory, reservations, orders)
const getAdminHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getAuthToken()}`
});

// Admin Dashboard KPI summaries loading
const loadAdminKPIs = async () => {
  const revEl = document.getElementById('admin-kpi-revenue');
  const ordEl = document.getElementById('admin-kpi-orders');
  const custEl = document.getElementById('admin-kpi-customers');
  const resEl = document.getElementById('admin-kpi-reservations');

  if (!revEl) return;

  try {
    const res = await fetch(`${API_URL}/admin/dashboard-summary`, {
      headers: getAdminHeaders()
    });
    const data = await res.json();

    if (data.success) {
      const summary = data.summary;
      revEl.innerHTML = `$${summary.totalRevenue.toFixed(2)}`;
      ordEl.innerText = summary.ordersCount;
      custEl.innerText = summary.customersCount;
      resEl.innerText = summary.reservationsCount;

      // Render recent orders in table format matching Visily mockup
      const recentContainer = document.getElementById('admin-recent-orders-list');
      if (recentContainer) {
        if (data.recentOrders.length === 0) {
          recentContainer.innerHTML = `<p style="text-align:center; color:var(--gray); padding:1rem 0;">No incoming orders registered.</p>`;
          return;
        }

        recentContainer.innerHTML = `
          <div class="table-wrapper" style="border:none; box-shadow:none; margin:0;">
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="background:none; color:var(--gray); font-size:0.8rem; font-weight:600; border-bottom:1px solid var(--gray-light); padding:0.5rem 1rem; text-align:left;">Order ID</th>
                  <th style="background:none; color:var(--gray); font-size:0.8rem; font-weight:600; border-bottom:1px solid var(--gray-light); padding:0.5rem 1rem; text-align:left;">Customer</th>
                  <th style="background:none; color:var(--gray); font-size:0.8rem; font-weight:600; border-bottom:1px solid var(--gray-light); padding:0.5rem 1rem; text-align:left;">Items</th>
                  <th style="background:none; color:var(--gray); font-size:0.8rem; font-weight:600; border-bottom:1px solid var(--gray-light); padding:0.5rem 1rem; text-align:left;">Status</th>
                  <th style="background:none; color:var(--gray); font-size:0.8rem; font-weight:600; border-bottom:1px solid var(--gray-light); padding:0.5rem 1rem; text-align:left;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${data.recentOrders.map(order => {
                  const itemsSummary = order.items.map(item => `${item.quantity}x ${item.name}`).join(', ');
                  const badgeClass = order.status === 'Completed' ? 'status-completed' : (order.status === 'Cancelled' ? 'status-cancelled' : 'status-preparing');
                  return `
                    <tr style="border-bottom: 1px solid var(--gray-light);">
                      <td style="padding: 0.8rem 1rem; font-size:0.85rem; font-weight:600;">#ORD-${order._id.substr(-4)}</td>
                      <td style="padding: 0.8rem 1rem; font-size:0.85rem;">${order.customerId?.name || 'Walk-in Guest'}</td>
                      <td style="padding: 0.8rem 1rem; font-size:0.85rem; color:var(--gray);">${itemsSummary.length > 25 ? itemsSummary.substr(0, 25) + '...' : itemsSummary}</td>
                      <td style="padding: 0.8rem 1rem; font-size:0.85rem;"><span class="status-badge ${badgeClass}" style="font-size:0.7rem; padding:0.2rem 0.5rem;">${order.status}</span></td>
                      <td style="padding: 0.8rem 1rem; font-size:0.85rem; font-weight:700;">$${order.total.toFixed(2)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
      }
    }
  } catch (error) {
    console.error('Error fetching admin dashboard KPIs:', error);
  }
};

// Admin Menu Management
const loadAdminMenuCatalog = async () => {
  const container = document.getElementById('admin-menu-table-body');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/menu`);
    const data = await res.json();

    if (data.success) {
      container.innerHTML = data.items.map(item => `
        <tr>
          <td><strong>${item.name}</strong></td>
          <td>${item.category}</td>
          <td>$${item.price.toFixed(2)}</td>
          <td>
            <span class="status-badge ${item.isAvailable ? 'status-completed' : 'status-cancelled'}">
              ${item.isAvailable ? 'Available' : 'Unavailable'}
            </span>
          </td>
          <td>
            <button onclick="editMenuItemPrompt('${item._id}')" class="btn btn-secondary" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;">Edit</button>
            <button onclick="deleteMenuItem('${item._id}')" class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size: 0.8rem; border-color: var(--danger); color: var(--danger);">Delete</button>
          </td>
        </tr>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading admin menu catalog:', error);
  }
};

const handleCreateMenuItem = async (event) => {
  event.preventDefault();
  const name = document.getElementById('menu-name').value;
  const description = document.getElementById('menu-desc').value;
  const category = document.getElementById('menu-cat').value;
  const price = parseFloat(document.getElementById('menu-price').value);
  const imageUrl = document.getElementById('menu-image').value;
  const isAvailable = document.getElementById('menu-avail').checked;

  try {
    const res = await fetch(`${API_URL}/menu`, {
      method: 'POST',
      headers: getAdminHeaders(),
      body: JSON.stringify({ name, description, category, price, imageUrl, isAvailable })
    });
    const data = await res.json();

    if (data.success) {
      alert('Menu item added successfully!');
      closeAdminModal();
      loadAdminMenuCatalog();
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error('Error adding menu item:', error);
  }
};

const deleteMenuItem = async (id) => {
  if (!confirm('Are you sure you want to delete this menu item?')) return;

  try {
    const res = await fetch(`${API_URL}/menu/${id}`, {
      method: 'DELETE',
      headers: getAdminHeaders()
    });
    const data = await res.json();

    if (data.success) {
      alert('Menu item deleted successfully.');
      loadAdminMenuCatalog();
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error('Error deleting menu item:', error);
  }
};

// Admin Orders Management
const loadAdminOrders = async () => {
  const container = document.getElementById('admin-orders-table-body');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/orders/admin`, {
      headers: getAdminHeaders()
    });
    const data = await res.json();

    if (data.success) {
      container.innerHTML = data.orders.map(order => `
        <tr>
          <td>#${order._id.substr(-6)}</td>
          <td>${order.customerId?.name || 'Anonymous'}</td>
          <td>${order.orderType}</td>
          <td>$${order.total.toFixed(2)}</td>
          <td>
            <select onchange="updateOrderStatus('${order._id}', this.value)" style="padding: 0.3rem; border-radius: var(--radius-sm);">
              <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Preparing" ${order.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
              <option value="Ready" ${order.status === 'Ready' ? 'selected' : ''}>Ready</option>
              <option value="Dispatched" ${order.status === 'Dispatched' ? 'selected' : ''}>Dispatched</option>
              <option value="Completed" ${order.status === 'Completed' ? 'selected' : ''}>Completed</option>
              <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
          </td>
          <td>
            <select onchange="updateOrderPaymentStatus('${order._id}', this.value)" style="padding: 0.3rem; border-radius: var(--radius-sm);">
              <option value="Pending" ${order.paymentStatus === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Paid" ${order.paymentStatus === 'Paid' ? 'selected' : ''}>Paid</option>
              <option value="Failed" ${order.paymentStatus === 'Failed' ? 'selected' : ''}>Failed</option>
            </select>
          </td>
        </tr>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading admin orders list:', error);
  }
};

const updateOrderStatus = async (id, status) => {
  try {
    const res = await fetch(`${API_URL}/orders/${id}/status`, {
      method: 'PUT',
      headers: getAdminHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (data.success) {
      alert('Order workflow status updated successfully.');
    }
  } catch (error) {
    console.error('Error updating status:', error);
  }
};

const updateOrderPaymentStatus = async (id, paymentStatus) => {
  try {
    const res = await fetch(`${API_URL}/orders/${id}/status`, {
      method: 'PUT',
      headers: getAdminHeaders(),
      body: JSON.stringify({ paymentStatus })
    });
    const data = await res.json();
    if (data.success) {
      alert('Order payment status updated successfully.');
    }
  } catch (error) {
    console.error('Error updating payment status:', error);
  }
};

// Admin Reservations Management
const loadAdminReservations = async () => {
  const container = document.getElementById('admin-reservations-table-body');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/reservations/admin`, {
      headers: getAdminHeaders()
    });
    const data = await res.json();

    if (data.success) {
      container.innerHTML = data.reservations.map(booking => `
        <tr>
          <td>Table #${booking.tableNumber}</td>
          <td>${booking.customerId?.name || 'Anonymous'}</td>
          <td>${new Date(booking.date).toLocaleDateString()}</td>
          <td>${booking.timeSlot}</td>
          <td>${booking.guestCount} guests</td>
          <td>
            <select onchange="updateBookingStatus('${booking._id}', this.value)" style="padding: 0.3rem; border-radius: var(--radius-sm);">
              <option value="Booked" ${booking.status === 'Booked' ? 'selected' : ''}>Booked</option>
              <option value="Completed" ${booking.status === 'Completed' ? 'selected' : ''}>Completed</option>
              <option value="Cancelled" ${booking.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
          </td>
        </tr>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading admin reservations:', error);
  }
};

const updateBookingStatus = async (id, status) => {
  try {
    const res = await fetch(`${API_URL}/reservations/${id}/status`, {
      method: 'PUT',
      headers: getAdminHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (data.success) {
      alert('Table reservation status updated successfully.');
    }
  } catch (error) {
    console.error('Error updating reservation:', error);
  }
};

// Admin Inventory Management
const loadAdminInventory = async () => {
  const container = document.getElementById('admin-inventory-table-body');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/inventory`, {
      headers: getAdminHeaders()
    });
    const data = await res.json();

    if (data.success) {
      container.innerHTML = data.inventory.map(item => {
        const isLow = item.stockLevel <= item.reorderLevel;
        const statusText = isLow ? `<span class="stock-warning">Low Stock</span>` : `<span class="stock-ok">Good</span>`;
        return `
          <tr>
            <td><strong>${item.ingredientName}</strong></td>
            <td>${item.stockLevel} ${item.unit}</td>
            <td>${item.reorderLevel} ${item.unit}</td>
            <td>${statusText}</td>
            <td>
              <button onclick="restockItemPrompt('${item._id}', ${item.stockLevel})" class="btn btn-secondary" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;">Restock</button>
            </td>
          </tr>
        `;
      }).join('');
    }
  } catch (error) {
    console.error('Error loading admin stock list:', error);
  }
};

const restockItemPrompt = async (id, currentStock) => {
  const newLevel = prompt('Enter new stock level quantity:', currentStock);
  if (newLevel === null) return;

  try {
    const res = await fetch(`${API_URL}/inventory/${id}`, {
      method: 'PUT',
      headers: getAdminHeaders(),
      body: JSON.stringify({ stockLevel: parseFloat(newLevel) })
    });
    const data = await res.json();
    if (data.success) {
      alert('Inventory stock replenished successfully.');
      loadAdminInventory();
    }
  } catch (error) {
    console.error('Error updating stock level:', error);
  }
};

// Admin Customers List
const loadAdminCustomers = async () => {
  const container = document.getElementById('admin-customers-table-body');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/admin/customers`, {
      headers: getAdminHeaders()
    });
    const data = await res.json();

    if (data.success) {
      container.innerHTML = data.customers.map(c => `
        <tr>
          <td><strong>${c.name}</strong></td>
          <td>${c.email}</td>
          <td>${c.phone}</td>
          <td>${c.loyaltyPoints || 0} pts</td>
          <td>${c.address || 'No address logged'}</td>
        </tr>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading admin customers registry:', error);
  }
};

// Modal helpers
const openAdminModal = () => {
  const modal = document.getElementById('admin-form-modal');
  if (modal) modal.style.display = 'flex';
};

const closeAdminModal = () => {
  const modal = document.getElementById('admin-form-modal');
  if (modal) modal.style.display = 'none';
};

document.addEventListener('DOMContentLoaded', () => {
  const token = getAuthToken();
  if (!token || !isAdmin()) {
    window.location.href = 'index.html';
    return;
  }

  loadAdminKPIs();
  loadAdminMenuCatalog();
  loadAdminOrders();
  loadAdminReservations();
  loadAdminInventory();
  loadAdminCustomers();

  const addMenuForm = document.getElementById('admin-add-menu-form');
  if (addMenuForm) addMenuForm.addEventListener('submit', handleCreateMenuItem);
});
