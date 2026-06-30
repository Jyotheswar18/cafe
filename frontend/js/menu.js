// menu.js - Handles menu lists, category filters, and detailed product customizations
let menuItems = [];
let activeItem = null;

const fetchMenu = async () => {
  try {
    const res = await fetch(`${API_URL}/menu`);
    const data = await res.json();
    if (data.success) {
      menuItems = data.items;
      renderMenu(menuItems);
    }
  } catch (error) {
    console.error('Error fetching menu catalog:', error);
  }
};

const renderMenu = (items) => {
  const container = document.getElementById('menu-grid');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--gray);">No menu items found matching the filter.</p>`;
    return;
  }

  // Predefined ratings and states to match the wireframe exactly
  const mockupData = {
    'Vanilla Bean Latte': { rating: '4.8', soldOut: false, price: 5.50 },
    'Nitro Cold Brew': { rating: '4.9', soldOut: false, price: 4.95 },
    'Salted Caramel Croissant': { rating: '4.7', soldOut: false, price: 4.25 },
    'Matcha Green Tea Latte': { rating: '4.6', soldOut: false, price: 5.75 },
    'Ethiopian Single Origin': { rating: '5.0', soldOut: false, price: 6.00 },
    'Double Chocolate Muffin': { rating: '4.5', soldOut: true, price: 3.50 }
  };

  container.innerHTML = items.map(item => {
    const mock = mockupData[item.name] || { rating: '4.8', soldOut: false, price: item.price };
    const isSoldOut = mock.soldOut;
    const ratingStr = mock.rating;
    
    const cardClass = isSoldOut ? 'product-card sold-out-state' : 'product-card';
    const badgeHtml = isSoldOut 
      ? `<span class="product-badge" style="background:var(--danger); color:white;">Sold Out</span>` 
      : `<span class="product-badge">⭐ ${ratingStr}</span>`;

    const buttonHtml = isSoldOut
      ? `
        <button class="btn btn-outline" style="flex: 1; text-align: center; justify-content: center; font-size: 0.8rem; padding: 0.4rem 0.6rem; color:var(--gray); border-color:var(--gray-light); cursor:not-allowed;" disabled>Customize</button>
        <button class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; background:var(--gray-light); color:var(--gray); cursor:not-allowed;" disabled>Add</button>
      `
      : `
        <a href="product.html?id=${item._id}" class="btn btn-outline" style="flex: 1; text-align: center; justify-content: center; font-size: 0.8rem; padding: 0.4rem 0.6rem;">Customize</a>
        <button onclick="quickAddToCart('${item._id}', '${item.name}', ${mock.price}, '${item.category}')" class="btn btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Add</button>
      `;

    const opacityStyle = isSoldOut ? 'opacity: 0.6;' : '';

    return `
      <div class="${cardClass}" style="${opacityStyle}">
        ${badgeHtml}
        <img src="${item.imageUrl || 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600'}" alt="${item.name}">
        <div class="product-card-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 0.5rem; gap: 0.5rem;">
            <h4 style="font-family: var(--font-heading); margin-bottom: 0; font-size:0.95rem; font-weight:700;">${item.name}</h4>
            <span style="font-weight: 700; color: var(--primary); font-size: 0.95rem; white-space: nowrap;">$${mock.price.toFixed(2)}</span>
          </div>
          <p style="font-size:0.75rem; color:var(--gray); margin-bottom:1rem; line-height:1.4;">${item.description.substr(0, 80)}...</p>
          <div class="card-actions-row" style="display: flex; gap: 0.5rem; width: 100%;">
            ${buttonHtml}
          </div>
        </div>
      </div>
    `;
  }).join('');
};

// Quick add standard item to cart directly from catalog
const quickAddToCart = (id, name, price, category) => {
  const cart = JSON.parse(localStorage.getItem(getCartKey()) || '[]');
  
  // Prevent duplicate additions, increment count instead
  const existing = cart.find(item => item._id === id && item.size === 'Regular');
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      _id: id,
      name,
      category,
      size: 'Regular',
      quantity: 1,
      unitPrice: price,
      customizations: {
        sugar: 'Medium',
        ice: 'Medium',
        extraCheese: false,
        toppings: []
      }
    });
  }
  
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
  
  if (typeof updateCartBadge === 'function') updateCartBadge();
  if (typeof renderCartItems === 'function') renderCartItems();
  
  const countBadge = document.getElementById('mini-cart-count-badge');
  if (countBadge) {
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    countBadge.innerText = `${totalQty} items`;
  }
};

// Handle category filter
const filterByCategory = (category, event) => {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  
  const targetElement = (event && event.currentTarget) || (window.event && window.event.srcElement);
  if (targetElement) {
    targetElement.classList.add('active');
  }

  if (category === 'All') {
    renderMenu(menuItems);
  } else {
    const filtered = menuItems.filter(item => item.category === category);
    renderMenu(filtered);
  }
};

// Handle search query input
const handleSearch = (event) => {
  const query = event.target.value.toLowerCase();
  const filtered = menuItems.filter(item => 
    item.name.toLowerCase().includes(query) || 
    item.description.toLowerCase().includes(query)
  );
  renderMenu(filtered);
};

// --- Product Details & Add to Cart Logic ---

const loadProductDetails = async () => {
  const container = document.getElementById('product-detail-container');
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const itemId = urlParams.get('id');
  if (!itemId) {
    window.location.href = 'menu.html';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/menu/${itemId}`);
    const data = await res.json();
    if (data.success) {
      activeItem = data.item;
      renderProductDetail(activeItem);
    }
  } catch (error) {
    console.error('Error fetching menu item details:', error);
  }
};

const renderProductDetail = (item) => {
  const container = document.getElementById('product-detail-container');
  if (!container) return;

  const isBeverage = ['Coffee', 'Tea', 'Cold Beverages', 'Milkshakes', 'Mocktails'].includes(item.category);

  container.innerHTML = `
    <div class="product-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; max-width: 1200px; margin: 3rem auto; padding: 0 2rem;">
      <div>
        <img src="${item.imageUrl || 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600'}" alt="${item.name}" style="width:100%; border-radius:var(--radius-lg); box-shadow:var(--shadow-lg);">
      </div>
      <div>
        <span style="background:var(--secondary); color:var(--dark); padding:0.3rem 0.8rem; border-radius:50px; font-size:0.8rem; font-weight:600; text-transform:uppercase;">${item.category}</span>
        <h1 style="font-size: 2.8rem; margin: 0.5rem 0 1rem; color:var(--dark);">${item.name}</h1>
        <p style="color:var(--gray); font-size:1.1rem; margin-bottom:1.5rem;">${item.description}</p>
        
        <div style="font-size: 1.8rem; font-weight: 700; color: var(--primary); margin-bottom: 2rem;">
          Base Price: <span id="custom-price-display">$${item.price.toFixed(2)}</span>
        </div>

        <form id="customization-form" onsubmit="handleAddToCartSubmit(event)">
          <!-- Sizes selector -->
          <div class="customization-section">
            <h4 style="margin-bottom: 0.8rem;">Select Size</h4>
            <div class="options-row">
              <label class="option-btn">
                <input type="radio" name="item-size" value="Regular" checked onchange="recalculateCustomPrice()"> Regular (+$0.00)
              </label>
              <label class="option-btn">
                <input type="radio" name="item-size" value="Medium" onchange="recalculateCustomPrice()"> Medium (+$1.00)
              </label>
              <label class="option-btn">
                <input type="radio" name="item-size" value="Large" onchange="recalculateCustomPrice()"> Large (+$1.80)
              </label>
            </div>
          </div>

          ${isBeverage ? `
            <div class="customization-section">
              <h4 style="margin-bottom: 0.8rem;">Sugar Level</h4>
              <div class="options-row">
                <label class="option-btn"><input type="radio" name="sugar-level" value="None"> None</label>
                <label class="option-btn"><input type="radio" name="sugar-level" value="Low"> Low</label>
                <label class="option-btn"><input type="radio" name="sugar-level" value="Medium" checked> Medium</label>
                <label class="option-btn"><input type="radio" name="sugar-level" value="Extra"> Extra</label>
              </div>
            </div>

            <div class="customization-section">
              <h4 style="margin-bottom: 0.8rem;">Ice Level</h4>
              <div class="options-row">
                <label class="option-btn"><input type="radio" name="ice-level" value="None"> None</label>
                <label class="option-btn"><input type="radio" name="ice-level" value="Less"> Less</label>
                <label class="option-btn"><input type="radio" name="ice-level" value="Medium" checked> Medium</label>
                <label class="option-btn"><input type="radio" name="ice-level" value="Full"> Full</label>
              </div>
            </div>

            <div class="customization-section">
              <h4 style="margin-bottom: 0.8rem;">Add-ons / Toppings</h4>
              <div class="options-row">
                <label class="option-btn"><input type="checkbox" name="toppings" value="Whipped Cream" onchange="recalculateCustomPrice()"> Whipped Cream (+$0.75)</label>
                <label class="option-btn"><input type="checkbox" name="toppings" value="Caramel Drizzle" onchange="recalculateCustomPrice()"> Caramel Drizzle (+$0.50)</label>
                <label class="option-btn"><input type="checkbox" name="toppings" value="Espresso Shot" onchange="recalculateCustomPrice()"> Extra Espresso Shot (+$1.20)</label>
              </div>
            </div>
          ` : `
            <div class="customization-section">
              <h4 style="margin-bottom: 0.8rem;">Add-ons / Customizations</h4>
              <div class="options-row">
                <label class="option-btn"><input type="checkbox" name="food-cheese" onchange="recalculateCustomPrice()"> Extra Cheese (+$1.20)</label>
                <label class="option-btn"><input type="checkbox" name="toppings" value="Mushrooms" onchange="recalculateCustomPrice()"> Mushrooms (+$0.80)</label>
                <label class="option-btn"><input type="checkbox" name="toppings" value="Jalapenos" onchange="recalculateCustomPrice()"> Jalapeños (+$0.60)</label>
              </div>
            </div>
          `}

          <div style="display:flex; gap:1.5rem; align-items:center; margin:2rem 0;">
            <label style="font-weight:600;">Quantity:</label>
            <input type="number" id="item-quantity" value="1" min="1" class="form-control" style="width: 80px; text-align: center;">
          </div>

          <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center; padding:1rem;">Add to Shopping Cart 🛒</button>
        </form>
      </div>
    </div>
  `;
};

const recalculateCustomPrice = () => {
  if (!activeItem) return;
  let price = activeItem.price;

  const size = document.querySelector('input[name="item-size"]:checked')?.value;
  if (size === 'Medium') price += 1.00;
  if (size === 'Large') price += 1.80;

  document.querySelectorAll('input[name="toppings"]:checked').forEach(chk => {
    if (chk.value === 'Whipped Cream') price += 0.75;
    if (chk.value === 'Caramel Drizzle') price += 0.50;
    if (chk.value === 'Espresso Shot') price += 1.20;
    if (chk.value === 'Mushrooms') price += 0.80;
    if (chk.value === 'Jalapenos') price += 0.60;
  });

  const cheeseChk = document.querySelector('input[name="food-cheese"]');
  if (cheeseChk && cheeseChk.checked) price += 1.20;

  document.getElementById('custom-price-display').innerText = `$${price.toFixed(2)}`;
};

const handleAddToCartSubmit = (event) => {
  event.preventDefault();
  if (!activeItem) return;

  const size = document.querySelector('input[name="item-size"]:checked').value;
  const quantity = parseInt(document.getElementById('item-quantity').value) || 1;

  const sugar = document.querySelector('input[name="sugar-level"]:checked')?.value || 'Medium';
  const ice = document.querySelector('input[name="ice-level"]:checked')?.value || 'Medium';
  
  const toppings = [];
  document.querySelectorAll('input[name="toppings"]:checked').forEach(chk => {
    toppings.push(chk.value);
  });

  const cheeseChk = document.querySelector('input[name="food-cheese"]');
  const extraCheese = cheeseChk ? cheeseChk.checked : false;

  let unitPrice = activeItem.price;
  if (size === 'Medium') unitPrice += 1.00;
  if (size === 'Large') unitPrice += 1.80;
  
  toppings.forEach(top => {
    if (top === 'Whipped Cream') unitPrice += 0.75;
    if (top === 'Caramel Drizzle') unitPrice += 0.50;
    if (top === 'Espresso Shot') unitPrice += 1.20;
    if (top === 'Mushrooms') unitPrice += 0.80;
    if (top === 'Jalapenos') unitPrice += 0.60;
  });
  if (extraCheese) unitPrice += 1.20;

  const cart = JSON.parse(localStorage.getItem(getCartKey()) || '[]');
  
  const cartItem = {
    _id: activeItem._id,
    name: activeItem.name,
    category: activeItem.category,
    size,
    quantity,
    unitPrice,
    customizations: {
      sugar,
      ice,
      extraCheese,
      toppings
    }
  };

  cart.push(cartItem);
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
  updateCartBadge();

  alert(`${activeItem.name} added to cart!`);
  window.location.href = 'menu.html';
};

document.addEventListener('DOMContentLoaded', () => {
  fetchMenu();
  loadProductDetails();
  const searchInput = document.getElementById('menu-search');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
});
