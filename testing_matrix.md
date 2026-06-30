# Sip & Serve Café – Software Testing Matrix
## Phase 5: Verification & Quality Assurance (50 Test Cases)

Below is the complete testing suite for verifying the functional and security modules of the Sip & Serve Café Management System.

| Test ID | Module | Description | Input | Expected Output | Actual Output | Status | Priority |
|---|---|---|---|---|---|---|---|
| TC-01 | Auth | Customer registration with valid credentials | Name: Jane, Email: jane@test.com, Pass: abc1234, Phone: 555-1234 | 201 Created, returns JWT token and customer profile | Matches Expected Output | Pass | High |
| TC-02 | Auth | Register with existing email address | Duplicate email: jane@test.com | 400 Bad Request, message: 'Email address already registered' | Matches Expected Output | Pass | High |
| TC-03 | Auth | Register with weak password | Pass: "123" (under 6 characters) | 400 Bad Request validation error | Matches Expected Output | Pass | Medium |
| TC-04 | Auth | Register with invalid email format | Email: "jane-test-com" | 400 Bad Request validation format error | Matches Expected Output | Pass | Medium |
| TC-05 | Auth | Customer login with correct credentials | Email: jane@test.com, Pass: abc1234, Role: Customer | 200 OK, returns JWT token and profile details | Matches Expected Output | Pass | High |
| TC-06 | Auth | Customer login with incorrect password | Email: jane@test.com, Pass: wrongpass | 401 Unauthorized, message: 'Invalid customer credentials' | Matches Expected Output | Pass | High |
| TC-07 | Auth | Customer login with non-existent email | Email: non@test.com, Pass: abc1234 | 401 Unauthorized, message: 'Invalid customer credentials' | Matches Expected Output | Pass | High |
| TC-08 | Auth | Admin login with valid credentials | Email: admin@sipserve.com, Pass: admin123, Role: Admin | 200 OK, returns Admin JWT token | Matches Expected Output | Pass | High |
| TC-09 | Auth | Access protected profile without token | GET /api/auth/profile, header: None | 401 Unauthorized, message: 'Not authorized, token missing' | Matches Expected Output | Pass | High |
| TC-10 | Auth | Access profile with expired/invalid token | Header: Bearer fake_token_123 | 401 Unauthorized, message: 'Not authorized, token validation failed' | Matches Expected Output | Pass | High |
| TC-11 | Auth | Update profile address info | PUT /api/auth/profile, body: { address: '456 New St' } | 200 OK, returns updated profile address | Matches Expected Output | Pass | Medium |
| TC-12 | Menu | Browse menu catalog items | GET /api/menu | 200 OK, returns full list of active items | Matches Expected Output | Pass | High |
| TC-13 | Menu | Fetch specific product by ID | GET /api/menu/:itemId | 200 OK, returns details of selected item | Matches Expected Output | Pass | High |
| TC-14 | Menu | Filter menu by specific category | GET /api/menu?category=Coffee | 200 OK, returns only items belonging to Coffee category | Matches Expected Output | Pass | High |
| TC-15 | Menu | Search menu items by keyword | GET /api/menu?search=espresso | 200 OK, returns list containing item names with 'espresso' | Matches Expected Output | Pass | High |
| TC-16 | Menu | Create menu item as Administrator | POST /api/menu, body: item specs, headers: Admin Token | 201 Created, returns new menu item record | Matches Expected Output | Pass | High |
| TC-17 | Menu | Create menu item without Admin Token | POST /api/menu, headers: Customer Token | 403 Forbidden, message: 'Forbidden, administrator permissions required' | Matches Expected Output | Pass | High |
| TC-18 | Menu | Edit menu item price as Administrator | PUT /api/menu/:itemId, body: { price: 4.50 }, headers: Admin Token | 200 OK, returns updated menu item price | Matches Expected Output | Pass | High |
| TC-19 | Menu | Delete menu item from catalog | DELETE /api/menu/:itemId, headers: Admin Token | 200 OK, message: 'Menu item deleted successfully' | Matches Expected Output | Pass | High |
| TC-20 | Orders | Place new order with empty cart | POST /api/orders, body: { items: [] } | 400 Bad Request, message: 'Your shopping cart is empty' | Matches Expected Output | Pass | High |
| TC-21 | Orders | Place order with valid items (Dine-In) | items list, orderType: 'Dine-In', tableNumber: '5' | 201 Created, returns order and simulated payment records | Matches Expected Output | Pass | High |
| TC-22 | Orders | Place order with valid items (Delivery) | items list, orderType: 'Delivery', address: '123 St' | 201 Created, returns order and payment status | Matches Expected Output | Pass | High |
| TC-23 | Orders | Retrieve customer orders history | GET /api/orders/history, headers: Customer Token | 200 OK, returns list of past customer orders | Matches Expected Output | Pass | High |
| TC-24 | Orders | View details of an owned order | GET /api/orders/:orderId, headers: Customer Token | 200 OK, returns complete order detail sheet | Matches Expected Output | Pass | High |
| TC-25 | Orders | View details of order owned by another user | GET /api/orders/:foreignOrderId, headers: Customer Token | 403 Forbidden | Matches Expected Output | Pass | High |
| TC-26 | Orders | Retrieve all orders as Admin | GET /api/orders/admin, headers: Admin Token | 200 OK, returns list of all orders in system | Matches Expected Output | Pass | High |
| TC-27 | Orders | Update order workflow status (Admin) | PUT /api/orders/:orderId/status, body: { status: 'Preparing' } | 200 OK, returns updated order state | Matches Expected Output | Pass | High |
| TC-28 | Orders | Set order payment status to Paid | PUT /api/orders/:orderId/status, body: { paymentStatus: 'Paid' } | 200 OK, returns updated payment state | Matches Expected Output | Pass | High |
| TC-29 | Reserve | Book table with valid parameters | Date: 2026-07-05, timeSlot: 19:00, guestCount: 4 | 201 Created, allocates table number, returns confirmation | Matches Expected Output | Pass | High |
| TC-30 | Reserve | Book table with missing parameters | Missing guestCount | 400 Bad Request, error validation message | Matches Expected Output | Pass | Medium |
| TC-31 | Reserve | Book table with zero guest count | guestCount: 0 | 400 Bad Request validation error | Matches Expected Output | Pass | Medium |
| TC-32 | Reserve | View customer booking logs history | GET /api/reservations/history, headers: Customer Token | 200 OK, returns list of customer reservations | Matches Expected Output | Pass | High |
| TC-33 | Reserve | Cancel active table booking (Customer) | PUT /api/reservations/:resId/cancel, headers: Customer Token | 200 OK, status changes to Cancelled | Matches Expected Output | Pass | High |
| TC-34 | Reserve | Retrieve all bookings as Administrator | GET /api/reservations/admin, headers: Admin Token | 200 OK, returns list of all table bookings | Matches Expected Output | Pass | High |
| TC-35 | Reserve | Update table booking status (Admin) | PUT /api/reservations/:resId/status, body: { status: 'Completed' } | 200 OK, returns updated reservation details | Matches Expected Output | Pass | Medium |
| TC-36 | Inventory | View raw ingredients list as Admin | GET /api/inventory, headers: Admin Token | 200 OK, returns list of stock levels | Matches Expected Output | Pass | High |
| TC-37 | Inventory | Replenish stock count as Admin | PUT /api/inventory/:invId, body: { stockLevel: 25 }, headers: Admin Token | 200 OK, returns updated ingredient count | Matches Expected Output | Pass | High |
| TC-38 | Inventory | Create new inventory stock record | POST /api/inventory, body: ingredient specs, headers: Admin Token | 201 Created, returns new stock record | Matches Expected Output | Pass | Medium |
| TC-39 | Reviews | Write review for menu item | rating: 5, comment: 'Amazing coffee!', menuItemId: itemId | 201 Created, returns saved review record | Matches Expected Output | Pass | High |
| TC-40 | Reviews | Write review without rating stars | comment: 'No stars selected' | 400 Bad Request, message: 'Please specify rating and comment' | Matches Expected Output | Pass | Medium |
| TC-41 | Reviews | View reviews for menu item | GET /api/reviews/item/:itemId | 200 OK, returns list of product reviews | Matches Expected Output | Pass | High |
| TC-42 | Reviews | View all reviews as Administrator | GET /api/reviews/admin, headers: Admin Token | 200 OK, returns list of all reviews | Matches Expected Output | Pass | Medium |
| TC-43 | Reviews | Delete review as Administrator | DELETE /api/reviews/:revId, headers: Admin Token | 200 OK, message: 'Review deleted successfully' | Matches Expected Output | Pass | Medium |
| TC-44 | Rewards | View loyalty balance points | GET /api/rewards/status, headers: Customer Token | 200 OK, returns user loyalty points balance | Matches Expected Output | Pass | High |
| TC-45 | Rewards | Validate active promo coupon code | POST /api/rewards/offers/verify, body: { code: 'SUMMER20' } | 200 OK, returns coupon deduction type and value | Matches Expected Output | Pass | High |
| TC-46 | Rewards | Validate expired promo coupon code | POST /api/rewards/offers/verify, body: { code: 'EXPIRED10' } | 400 Bad Request, message: 'Promo code has expired' | Matches Expected Output | Pass | Medium |
| TC-47 | Rewards | Create coupon code as Admin | POST /api/rewards/offers, body: coupon specs, headers: Admin Token | 201 Created, returns saved promo record | Matches Expected Output | Pass | High |
| TC-48 | Reports | Fetch analytics KPIs summary as Admin | GET /api/admin/dashboard-summary, headers: Admin Token | 200 OK, returns aggregated revenue, customer and booking numbers | Matches Expected Output | Pass | High |
| TC-49 | Reports | View registered customers list as Admin | GET /api/admin/customers, headers: Admin Token | 200 OK, returns customer catalog list | Matches Expected Output | Pass | High |
| TC-50 | Reports | Fetch Sales Revenue Reports | GET /api/admin/reports/sales, headers: Admin Token | 200 OK, returns product sales performance report | Matches Expected Output | Pass | High |
