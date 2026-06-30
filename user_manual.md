# Sip & Serve Café – Customer User Manual
## How to Use the Customer Web Portal

Welcome to the Sip & Serve Café web portal! This guide walks you through register accounts, browsing menu lists, customizing coffee options, ordering checkouts, and booking cafe tables.

---

## 🔐 1. Authentication & Profiling

### Create a New Customer Account
1. Open the home page and click **Log In** in the top navigation bar.
2. Under the login box, click **Create an account**.
3. Fill in your **Full Name**, **Email Address**, **Contact Number**, and **Default Delivery Address**.
4. Create a password (minimum 6 characters) and click **Sign Up**.
5. The system will automatically redirect you to the **Customer Dashboard**.

### Log In to an Existing Account
1. Go to `login.html`.
2. Enter your registered email address and password.
3. Keep the "Portal Role" dropdown set to **Customer**.
4. Click **Log In Securely**.

---

## ☕ 2. Browsing & Customizing Menu Items

### Filter & Search
1. Click **Menu** in the top navigation bar.
2. Use the left categories sidebar to filter items by categories like Coffee, Pizza, desserts, or mocktails.
3. Use the top search bar to type keywords (e.g., "Latte", "Margherita") to filter matching food cards.

### Product Customization
1. Click **View Options** on any product card in the menu grid.
2. Select your desired beverage or food size: Regular, Medium (+$1.00), or Large (+$1.80).
3. If ordering a beverage, select your preferred sugar and ice levels (None, Low, Medium, Extra).
4. Add extra toppings (e.g., Whipped Cream, Caramel Drizzle) by ticking the checkboxes. The price updates dynamically based on your selections.
5. Set your quantity and click **Add to Shopping Cart 🛒**.

---

## 🛒 3. Shopping Cart & Checkouts

### Review Cart Items
1. Click the **Cart icon (🛒)** in the top navigation bar.
2. You will see a list of all added items, their customized details, quantities, and pricing.
3. Use the **+** or **-** buttons to adjust item quantities, or click the **trash bin icon (🗑️)** to remove items.
4. Review the subtotal and tax calculation in the bill summary box.
5. Click **Proceed to Checkout**.

### Fulfillment & Discounts
1. In the **Fulfillment & Delivery Details** form, select your order type:
   * **Dine-In**: Enter your table number.
   * **Takeaway**: Enter your contact number.
   * **Delivery**: Provide your delivery address.
2. Apply promo coupons by entering the code in the **Apply Coupon Code** box.
3. Enter your loyalty points in the **Redeem Loyalty Points** input to get cash discounts ($0.10 off per point).
4. Click **Proceed to Simulated Payment**.

---

## 💳 4. Simulating Payments & Tracking Orders

### Payment Gateway Simulator
1. Choose your payment method: **Credit/Debit Card**, **UPI/QR Scan**, or **Cash**.
2. If paying by card, fill in mock card values and click **Confirm & Pay Now**.
3. If paying with cash, select the option and click **Confirm & Pay Now** (no card details needed).

### Track Order Status
1. On successful payment, the system redirects you to the **Order Confirmed** screen, displaying your order details.
2. Click **Track Live Order 🚗** to view preparation stages in real time:
   * `Placed` -> `Preparing` -> `Ready` -> `Out` -> `Complete`.
3. The tracking page polls the backend every 10 seconds for real-time status updates from the kitchen.

---

## 📅 5. Table Reservations

### Book a Table
1. Click **Table Booking** in the top navigation bar.
2. Fill in the **Date of Booking**, choose a **Time Slot**, and enter the **Number of Guests**.
3. Add any special requests (e.g., "Wheelchair access", "High chair for child").
4. Click **Confirm Booking**.
5. The system will book the table and allocate a table number.

### Cancel a Reservation
1. Go to the table booking page.
2. Scroll to the **My Table Bookings** section to see your reservations.
3. Click **Cancel** on any booking with a `Booked` status to cancel it.
