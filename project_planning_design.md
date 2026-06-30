# Sip & Serve – Smart Café Management System
## Software Engineering Project Report: Planning, UI/UX Design & System Architecture

This document contains **Phase 1 (Project Planning)**, **Phase 2 (UI/UX Design)**, and **Phase 3 (System Design & Architecture)** for the Sip & Serve Café Management System.

---

## PHASE 1: Project Planning

### 1.1 Problem Statement
Traditional café ordering and management processes are plagued by inefficiencies: manual paper order-taking leads to errors, peak-hour queues delay services, inventory tracking is disconnected from actual sales (causing stockouts or waste), and customer loyalty is difficult to build without personalized digital engagement. Modern customers expect a unified experience: seamless browsing, customization of food/beverages, flexible order fulfillment (dine-in, takeaway, delivery), and real-time tracking, alongside integrated table reservations. There is a critical need for an end-to-end, multi-actor (Customer & Administrator) digital platform that bridges the gap between customer convenience and administrative control.

### 1.2 Objectives
1. **Customer Convenience**: Enable customers to browse menu items, customize orders (sizes, ingredients, add-ons), pay securely online, reserve tables, track orders in real-time, earn loyalty points, and write reviews.
2. **Operational Efficiency**: Provide administrators with a dashboard for real-time order tracking, menu item management, dynamic pricing, inventory tracking with low-stock alerts, table reservation management, and automated sales reporting.
3. **Data-Driven Insights**: Capture and visualize sales revenue, order statistics, customer feedback, and inventory levels to support informed business decision-making.

### 1.3 Scope
The system is built as a complete client-server application. It includes:
* **Customer Facing Portal**: A responsive web application accessible via desktop/mobile browsers.
* **Admin Portal**: A separate workspace with access-controlled management dashboards.
* **REST Backend Service**: An API layer handling authentication, business logic, transactions, and notification dispatch.
* **Database System**: A persistent, structured MongoDB database mapping relational collections (Customers, Orders, MenuItems, etc.) through document-based modeling.

### 1.4 Functional Requirements
#### Customer Modules
* **Registration & Auth**: Sign up, secure login (JWT), password encryption (bcrypt), password reset placeholder, and session logout.
* **Interactive Menu**: Category-based browsing, real-time keyword search, favorite items marking, and detailed product views.
* **Beverage/Food Customization**: Interactive selectors for size (Regular, Medium, Large), sugar level, ice level, toppings, and extra cheese.
* **Shopping Cart & Checkout**: Interactive cart with price summaries, tax calculation, discount apply, and selection of order types (Dine-In, Takeaway, Delivery).
* **Payment Integration**: Simulation of secure online payment gateways (Stripe/PayPal interfaces) updating payment collections.
* **Order Tracking & History**: Live order state updates (Pending -> Preparing -> Ready -> Dispatched -> Completed) and historical records.
* **Table Reservation**: Visual table booking selection (dates, time-slots, guests count) and reservation history tracking.
* **Loyalty & Rewards**: Automated point accrual (e.g., 10% of order value) and dashboard with point-redemption features.
* **Reviews & Ratings**: Text reviews and numeric star ratings for menu items and café services.

#### Administrator Modules
* **Dynamic Menu Manager**: Add, edit, disable, or delete menu items and categories.
* **Inventory Control**: Real-time stock counts linked to order consumption with threshold-based low-stock warnings.
* **Order Orchestration**: Global dashboard displaying incoming orders with real-time status updates.
* **Reservation Logs**: List, verify, and cancel table bookings.
* **Customer Relations**: View registered customers, disable/enable accounts, and view loyalty milestones.
* **Campaign & Offers**: Manage discount coupons and seasonal offers.
* **Sales Analytics**: Generate graphical and tabular reports detailing revenue, popular menu items, and peak order hours.

### 1.5 Non-Functional Requirements
* **Performance**: API responses within 500ms; pages load in under 2 seconds.
* **Scalability**: Capable of handling up to 100 concurrent table reservations and 500 concurrent ordering sessions.
* **Security**: SSL/HTTPS configuration; password hashing with salt rounds of 10; protection against SQL/NoSQL Injection; cross-origin request handling.
* **Availability**: 99.9% uptime target with automatic failover support on cloud platforms.
* **Usability & Accessibility**: Intuitive responsive design meeting WCAG 2.1 AA contrast and navigation guidelines.

### 1.6 User Stories
1. *As a Customer*, I want to create an account and log in securely so that I can store my order history and earn loyalty points.
2. *As a Customer*, I want to filter the menu by categories (like Coffee, Pizza, desserts) so that I can quickly find what I want.
3. *As a Customer*, I want to customize my coffee's sugar level and size so that the order matches my taste profile.
4. *As a Customer*, I want to choose between delivery and dine-in so that I can order based on my current location and schedule.
5. *As an Admin*, I want to view a dashboard with today's total revenue and orders so that I can monitor the business performance in real time.
6. *As an Admin*, I want to update the inventory level of coffee beans so that the system can automatically warn me when ingredients are low.

### 1.7 Acceptance Criteria
* **Checkout Approval**: Orders must not be placed if the cart is empty or if required customer fields (e.g. delivery address) are missing.
* **Auth Guarding**: Admin management APIs and dashboards must return a `401 Unauthorized` status if accessed without a valid admin token.
* **Loyalty Point Calculation**: Loyalty points must increment by 1 point per $1 spent on completed orders.

### 1.8 Software Development Methodology
The project follows the **Agile-Scrum Methodology**. Development is divided into 2-week Sprints:
* **Sprint 1**: Requirements Analysis & Database/API design.
* **Sprint 2**: Backend core development & auth flows.
* **Sprint 3**: Frontend UI creation and backend API integration.
* **Sprint 4**: Testing, verification, security audits, and production deployment.

---

## PHASE 2: UI/UX Design & Presentation Layer

### 2.1 UI Flow & Navigation Schema
The user flow follows a logical, step-by-step funnel to minimize drop-offs. Below is the screen navigation schema:

```mermaid
graph TD
    %% Define Styles
    style Index fill:#d4a373,stroke:#333,stroke-width:2px,color:#fff
    style Menu fill:#d4a373,stroke:#333,stroke-width:2px,color:#fff
    style Product fill:#e9c46a,stroke:#333,stroke-width:1px
    style Login fill:#a8dadc,stroke:#333,stroke-width:1px
    style Admin fill:#1d3557,stroke:#333,stroke-width:2px,color:#fff

    Index[Landing / Home Page] --> Menu[Menu Page]
    Menu --> Product[Product Detail & Customization]
    Product --> Cart[Shopping Cart]
    Cart --> LoginCheck{Is User Logged In?}
    LoginCheck -- No --> Login[Login / Register]
    LoginCheck -- Yes --> Checkout[Checkout Page]
    Checkout --> Payment[Payment Simulation]
    Payment --> Confirm[Order Confirmation]
    Confirm --> Track[Track Live Order]
    
    %% Other Flows
    Index --> Reserve[Table Reservation]
    Index --> CustDash[Customer Dashboard]
    CustDash --> Hist[Order History]
    CustDash --> Rew[Loyalty Rewards]
    CustDash --> Profile[Profile & Address Manager]
    CustDash --> Revs[Reviews & Feedback]

    %% Admin Flow
    Login --> AdminCheck{Is Admin?}
    AdminCheck -- Yes --> Admin[Admin Dashboard]
    Admin --> AdminMenu[Manage Menu]
    Admin --> AdminOrd[Manage Orders]
    Admin --> AdminRes[Manage Reservations]
    Admin --> AdminInv[Manage Inventory]
    Admin --> AdminCust[Manage Customers]
    Admin --> AdminOff[Manage Offers]
    Admin --> AdminRep[Sales Reports]
```

### 2.2 Design System Decisions
To project a premium, warm, and inviting café aesthetic, the system uses custom variables styled in vanilla CSS:

* **Color Palette (Warm Coffee & Gold Tone)**:
  * Primary Accent: `#d4a373` (Warm Latte Gold)
  * Secondary Contrast: `#faedcd` (Cream/Milk White)
  * Dark Text/Neutral Dark: `#264653` (Charcoal Teal)
  * Light Background: `#fefae0` (Soft Buttercream)
  * Admin Primary Accent: `#1d3557` (Deep Corporate Navy)
  * State Colors: Red Alert `#e76f51` (Warm Terracotta), Green Success `#2a9d8f` (Earthy Teal).
* **Typography**:
  * Body font: `'Outfit', sans-serif` (Modern, rounded geometry)
  * Header/Accent font: `'Playfair Display', serif` (Elegant, classical serif for headings)
* **Icons**:
  * Custom styled CSS-based iconography or SVG path inclusions (feather/lucide inspired inline SVGs) for performance.
* **Responsive Strategy**:
  * Mobile-first flex layout breaking down to linear columns under 768px.
  * Adaptive CSS grids for menu displays (1 column for mobile, 2 for tablet, 3-4 for desktop).
* **Accessibility**:
  * Semantic elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
  * Explicit `aria-label` tags on input fields and customized dropdown selectors.
  * WCAG 2.1 contrast ratio of > 4.5:1 for body copy.

---

## PHASE 3: System Design & Architecture

### 3.1 High-Level Architecture (Tiered MVC)
The system uses a 3-tier architectural model:
1. **Client / Presentation Tier**: Responsive multi-page web browser interface using static HTML templates, stylized with custom CSS, and bound to background REST clients (Vanilla JS fetch).
2. **Application / Logic Tier**: Express.js server on Node.js acting as a controller-routed API gateway. Implements JWT guards, session control, validation, and error filters.
3. **Data Tier**: MongoDB Database Cluster mapped via Mongoose ODM schemas.

```
+-----------------------------------------------------------------+
|                         CLIENT LAYER                            |
|             (Mobile & Desktop Web Browser Pages)                |
+-------------------------------+---------------------------------+
                                | HTTP REST / JSON Fetch
                                v
+-----------------------------------------------------------------+
|                        APPLICATION LAYER                        |
|        Node.js + Express.js API Controllers & Middleware       |
+-------------------------------+---------------------------------+
                                | Mongoose ODM Connections
                                v
+-----------------------------------------------------------------+
|                           DATA LAYER                            |
|                 MongoDB Database Collections                    |
+-----------------------------------------------------------------+
```

### 3.2 Data Flow Diagram (DFD Level 1)
```mermaid
graph TD
    Customer([Customer])
    Admin([Administrator])
    
    AuthProc[1.0 Auth & Session Process]
    MenuProc[2.0 Menu & Ordering Process]
    ResProc[3.0 Table Reservation Process]
    AdminProc[4.0 Admin Dashboard Process]
    
    CustDB[(Customers DB)]
    MenuDB[(Menu DB)]
    OrderDB[(Orders DB)]
    ResDB[(Reservations DB)]
    
    Customer -->|Credentials| AuthProc
    AuthProc -->|Read/Write| CustDB
    
    Customer -->|Add to Cart / Pay| MenuProc
    MenuProc -->|Get Items| MenuDB
    MenuProc -->|Save Order| OrderDB
    
    Customer -->|Book Table| ResProc
    ResProc -->|Save Booking| ResDB
    
    Admin -->|Manage Catalog & Orders| AdminProc
    AdminProc -->|CRUD| MenuDB
    AdminProc -->|Update Status| OrderDB
    AdminProc -->|Manage Bookings| ResDB
```

### 3.3 Database Entity Relationship Diagram (ERD)
The database structure details 12 critical collections. Relationships are built using Mongoose ObjectIds.

```mermaid
erDiagram
    Customers ||--o{ Orders : "places"
    Customers ||--o{ Reservations : "books"
    Customers ||--o{ Reviews : "writes"
    Customers ||--o{ LoyaltyRewards : "earns"
    Orders ||--|{ OrderItems : "contains"
    Orders ||--|| Payments : "settles"
    MenuItems ||--o{ OrderItems : "ordered_as"
    MenuItems ||--o{ Reviews : "reviewed_in"
    Inventory ||--|| MenuItems : "tracks"
    Offers ||--o{ Orders : "discounted_by"
    
    Customers {
        ObjectId id PK
        string name
        string email UNIQUE
        string password
        string phone
        string address
        int loyaltyPoints
    }
    
    Admins {
        ObjectId id PK
        string name
        string email UNIQUE
        string password
        string role
    }

    MenuItems {
        ObjectId id PK
        string name
        string description
        string category
        double price
        boolean isAvailable
        string imageUrl
    }

    Orders {
        ObjectId id PK
        ObjectId customerId FK
        string orderType "Dine-In / Takeaway / Delivery"
        string status "Pending / Preparing / Ready / Dispatched / Completed"
        double subtotal
        double tax
        double discount
        double total
        string paymentStatus "Pending / Paid / Failed"
    }

    OrderItems {
        ObjectId id PK
        ObjectId orderId FK
        ObjectId menuItemId FK
        int quantity
        string size
        string customizations
        double unitPrice
    }

    Reservations {
        ObjectId id PK
        ObjectId customerId FK
        date date
        string timeSlot
        int guestCount
        int tableNumber
        string status "Booked / Cancelled / Completed"
    }

    Payments {
        ObjectId id PK
        ObjectId orderId FK
        string paymentMethod "Card / UPI / Cash"
        string transactionId
        double amount
        string status
        date timestamp
    }

    Inventory {
        ObjectId id PK
        ObjectId menuItemId FK
        string ingredientName
        double stockLevel
        string unit
        double reorderLevel
    }

    Reviews {
        ObjectId id PK
        ObjectId customerId FK
        ObjectId menuItemId FK
        int rating
        string comment
        date timestamp
    }
    
    LoyaltyRewards {
        ObjectId id PK
        ObjectId customerId FK
        int pointsEarned
        int pointsRedeemed
        date updatedAt
    }

    Offers {
        ObjectId id PK
        string code UNIQUE
        string type "Percentage / Fixed"
        double value
        date expiryDate
        boolean active
    }
```

### 3.4 REST API Endpoints Layout
The API layer exposes clean routing for all modules. Tokens are parsed from the `Authorization: Bearer <JWT_TOKEN>` header.

| Module | Method | Endpoint | Description | Auth Required |
|---|---|---|---|---|
| **Auth** | POST | `/api/auth/register` | Register customer | No |
| | POST | `/api/auth/login` | Log in customer/admin | No |
| | GET | `/api/auth/profile` | Retrieve customer profile | Yes (Customer) |
| | PUT | `/api/auth/profile` | Edit customer profile | Yes (Customer) |
| **Menu** | GET | `/api/menu` | List all menu items | No |
| | GET | `/api/menu/:id` | Fetch specific item | No |
| | POST | `/api/menu` | Add menu item | Yes (Admin) |
| | PUT | `/api/menu/:id` | Edit menu item | Yes (Admin) |
| | DELETE | `/api/menu/:id` | Remove menu item | Yes (Admin) |
| **Orders**| POST | `/api/orders` | Place new order | Yes (Customer) |
| | GET | `/api/orders/history` | View customer order history | Yes (Customer) |
| | GET | `/api/orders/:id` | Fetch order details | Yes (All) |
| | PUT | `/api/orders/:id/status`| Update order status | Yes (Admin) |
| | GET | `/api/admin/orders` | List all system orders | Yes (Admin) |
| **Reservations** | POST | `/api/reservations` | Book a table | Yes (Customer) |
| | GET | `/api/reservations/history` | View customer bookings | Yes (Customer) |
| | PUT | `/api/reservations/:id/cancel`| Cancel booking | Yes (Customer) |
| | GET | `/api/admin/reservations` | Retrieve all bookings | Yes (Admin) |
| **Inventory** | GET | `/api/inventory` | View all stock items | Yes (Admin) |
| | PUT | `/api/inventory/:id` | Update stock levels | Yes (Admin) |
| **Reviews** | GET | `/api/reviews/:menuItemId`| Get reviews for a product | No |
| | POST | `/api/reviews` | Write new review | Yes (Customer) |
| **Offers** | GET | `/api/offers` | View active discounts | No |
| | POST | `/api/offers` | Create offer code | Yes (Admin) |
| **Analytics**| GET | `/api/admin/reports/sales`| Fetch sales/revenue reports | Yes (Admin) |
