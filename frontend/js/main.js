// main.js - Global Configuration, DOM Headers/Footers Injection, Session Control
const API_URL = 'http://localhost:5000/api';

// Check if user is logged in
const getAuthToken = () => localStorage.getItem('token');
const getLoggedUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Check if logged in user is admin
const isAdmin = () => {
  const user = getLoggedUser();
  return user && user.role === 'Admin';
};

// Log out user
const logoutUser = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  // Redirect back to entry login page (index.html)
  window.location.href = 'index.html';
};

const getCartKey = () => {
  const user = getLoggedUser();
  const userId = user ? (user.id || user._id) : null;
  return userId ? `cart_${userId}` : 'cart';
};

// Update cart badge indicator
const updateCartBadge = () => {
  const cart = JSON.parse(localStorage.getItem(getCartKey()) || '[]');
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cart-badge-count');
  if (badge) {
    badge.innerText = totalQty;
    badge.style.display = totalQty > 0 ? 'flex' : 'none';
  }
};

// Load standard page structures
document.addEventListener('DOMContentLoaded', () => {
  const token = getAuthToken();
  const user = getLoggedUser();

  // Enforce authentication gate based on user workflow diagram
  // Since index.html is the Login page now, the default empty path '/' serves the Login page.
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const publicPages = ['index.html', 'register.html'];

  if (!token && !publicPages.includes(currentPage)) {
    window.location.href = 'index.html';
    return;
  }

  const headerContainer = document.getElementById('main-header');
  const footerContainer = document.getElementById('main-footer');

  if (headerContainer) {
    let authNav = `
      <a href="index.html" class="btn btn-primary" style="padding: 0.4rem 1.2rem; font-size: 0.85rem; border-radius: 50px; background: var(--primary);">Sign In</a>
    `;
    if (token && user) {
      if (user.role === 'Admin') {
        authNav = `
          <div style="display:flex; align-items:center; gap:0.8rem;">
            <a href="adminDashboard.html" style="font-size:0.85rem; font-weight:600; color:var(--primary);">Admin Portal</a>
            <div style="width:35px; height:35px; border-radius:50%; background:var(--primary); color:white; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.9rem; cursor:pointer;" onclick="logoutUser()" title="Click to Logout">A</div>
          </div>
        `;
      } else {
        authNav = `
          <div style="display:flex; align-items:center; gap:0.8rem;">
            <a href="customerDashboard.html" style="font-size:0.85rem; font-weight:600; color:var(--primary);">Dashboard</a>
            <div style="width:35px; height:35px; border-radius:50%; background:var(--primary); color:white; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.9rem; cursor:pointer;" onclick="logoutUser()" title="Click to Logout">${user.name.charAt(0).toUpperCase()}</div>
          </div>
        `;
      }
    }

    headerContainer.innerHTML = `
      <div class="nav-container">
        <div class="logo">
          <a href="home.html">☕ Sip & <span>Serve</span></a>
        </div>
        <nav class="nav-menu">
          <a href="home.html" class="nav-link">Home</a>
          <a href="menu.html" class="nav-link">Menu</a>
          <a href="reservation.html" class="nav-link">Reservations</a>
          <a href="#footer-contact" class="nav-link">Contact</a>
        </nav>
        <div class="nav-actions">
          <input type="text" placeholder="Search coffee..." class="nav-search-bar" onkeypress="handleHeaderSearch(event)">
          <a href="cart.html" class="cart-icon-btn" aria-label="Cart" style="margin-left: 0.5rem; position: relative;">
            👜 <span id="cart-badge-count" class="cart-badge" style="display: none;">0</span>
          </a>
          ${authNav}
        </div>
      </div>
    `;
  }

  if (footerContainer) {
    footerContainer.setAttribute('id', 'footer-contact');
    footerContainer.innerHTML = `
      <div class="footer-content">
        <div class="footer-column" style="grid-column: 1 / 2;">
          <h3 style="font-size: 1.3rem; margin-bottom: 1rem; color: var(--primary);">☕ Sip & Serve</h3>
          <p style="color: var(--gray); font-size: 0.85rem; line-height: 1.6; max-width: 250px; margin-bottom: 1rem;">Crafting premium coffee and fresh artisanal snacks designed for your morning ritual.</p>
          <div style="display:flex; gap:0.8rem; font-size:1.1rem; color: var(--primary);">
            <span>🌐</span><span>📸</span><span>🐦</span>
          </div>
        </div>
        <div class="footer-column">
          <h3>Website</h3>
          <ul>
            <li><a href="home.html">Home</a></li>
            <li><a href="menu.html">Menu</a></li>
            <li><a href="reservation.html">Reservations</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h3>Support</h3>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h3>Contact</h3>
          <p style="margin-bottom:0.5rem; color:var(--dark);">📍 101 Espresso Blvd, Coffee City</p>
          <p style="margin-bottom:0.5rem; color:var(--dark);">📞 +1 (555) 263-3374</p>
          <p style="color:var(--dark);">✉️ hello@sipserve.com</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Sip & Serve Café. All rights reserved.</p>
      </div>
    `;
  }

  updateCartBadge();
});

const handleHeaderSearch = (event) => {
  if (event.key === 'Enter') {
    const val = event.target.value;
    window.location.href = `menu.html?search=${encodeURIComponent(val)}`;
  }
};
