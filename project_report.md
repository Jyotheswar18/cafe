# Sip & Serve – Smart Café Management System
## SOFTWARE ENGINEERING PROJECT REPORT

---

### COVER PAGE

**PROJECT TITLE**: Sip & Serve – Smart Café Management System  
**ACADEMIC YEAR**: 2026  
**SUBMITTED IN PARTIAL FULFILLMENT FOR THE DEGREE OF**: Bachelor of Technology / Bachelor of Science in Computer Science and Engineering  
**SUBMITTED BY**: [Student Name]  
**REGISTRATION NUMBER**: [Student Registration Number]  
**SUPERVISOR / PROJECT GUIDE**: [Guide Name / Professor Name]  
**DEPARTMENT**: Department of Computer Science & Engineering  

---

### CERTIFICATE

This is to certify that the project report entitled **"Sip & Serve – Smart Café Management System"** submitted by **[Student Name]** (Registration No: **[Student Registration Number]**) to the Department of Computer Science & Engineering is a record of bona fide work carried out by them under my supervision and guidance. The results embodied in this report have not been submitted to any other University or Institute for the award of any degree or diploma.

**Signature of Guide**: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
**Professor / Guide Name**: [Guide Name]  
**Date**: [Date]  

**Signature of Head of Department (HOD)**: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
**Date**: [Date]  

---

### ACKNOWLEDGEMENT

I express my deep sense of gratitude and sincere thanks to my project guide, **[Guide Name]**, Department of Computer Science & Engineering, for their valuable guidance, constant encouragement, and constructive criticisms throughout the development of this project.

I am also highly indebted to our Head of Department for providing the necessary facilities and support. Finally, I thank my family, peers, and friends who directly or indirectly assisted me in the successful completion of this software engineering project.

**[Student Name]**  
**Date**: June 30, 2026  

---

### ABSTRACT

Traditional café workflows rely on manual processes for order taking, inventory management, and customer loyalty retention. These manual steps often lead to human errors, queue congestion, and sub-optimal inventory levels. To address these limitations, this project presents **Sip & Serve**, a complete client-server Smart Café Management System. Built using HTML5, CSS3, and Vanilla JavaScript on the frontend, with a Node.js/Express.js backend and a MongoDB database, the system automates the entire café lifecycle. It offers customers online menu customization, delivery/dine-in choices, and loyalty rewards, while providing administrators with automated order tracking, inventory monitoring, table reservations, and sales analytics. System testing validated that the platform meets design specifications, ensuring secure operations and fast load times.

---

### 1. INTRODUCTION
With the rapid progression of digital commerce, customers expect convenient, personalized ordering processes. Cafés require automated systems to minimize delays, reduce ingredient waste, and build customer loyalty. **Sip & Serve** is a Web-based Café Management System that automates order handling, custom food/beverage creation, table reservations, payments, and inventory. This report details the software engineering methodologies, design decisions, implementation, and testing processes used to construct this platform.

### 2. LITERATURE REVIEW
Prior café automation projects relied on stand-alone desktop software or simple static websites. While desktop tools managed local billing, they lacked real-time customer tracking and remote ordering. Modern systems use cloud-hosted REST APIs, which allow web clients to synchronize with centralized databases. Implementing JSON Web Tokens (JWT) on top of Node.js ensures secure, stateless session tracking. Mongoose Object Document Mapper (ODM) simplifies database management by mapping application schemas to NoSQL MongoDB collections.

### 3. PROBLEM STATEMENT
Traditional café operations face several key challenges:
1. **Ordering Inefficiencies**: Queue congestion and manual billing sheets lead to high error rates and customer dissatisfaction.
2. **Inventory Stock Disconnects**: Kitchen staff lack real-time visibility into ingredient usage, causing either stockouts or food waste.
3. **Low Loyalty Engagement**: Paper-based loyalty cards are easily lost, reducing customer retention and engagement.

### 4. OBJECTIVES
The core objectives of the system are:
* Automate order taking with customizable size, sugar, and toppings options.
* Provide an interactive table reservation dashboard.
* Automatically update inventory stock levels as orders are processed.
* Implement a digital loyalty points program based on customer transactions.
* Give administrators real-time visibility into operations, inventory, and sales analytics.

### 5. SYSTEM ARCHITECTURE
The system uses a 3-tier model:
* **Presentation Tier**: Responsive HTML5, CSS3 grid layouts, and Vanilla JS fetch clients.
* **Application Tier**: Node.js and Express.js API routers protected by JWT authentication.
* **Data Tier**: MongoDB Atlas NoSQL database mapping relational schemas (Customers, Orders, MenuItems, Payments).

```
+-----------------------------------------------------------------+
|                       CLIENT BROWSER                            |
|             (HTML5 / CSS3 / Vanilla JavaScript)                 |
+-------------------------------+---------------------------------+
                                |
                                | HTTP REST APIs (JSON)
                                v
+-----------------------------------------------------------------+
|                       EXPRESS API GATEWAY                       |
|         (JWT Auth Guards, Controller Routers, Middlewares)      |
+-------------------------------+---------------------------------+
                                |
                                | Mongoose Connection
                                v
+-----------------------------------------------------------------+
|                      MONGODB DATABASE                           |
|      (Persistent Collections: Customers, Orders, Inventory)     |
+-----------------------------------------------------------------+
```

### 6. DATABASE DESIGN
The NoSQL schema uses references to link documents across 12 collections:
* **Customers**: Name, email, hashed password, phone, address, and loyalty points.
* **MenuItems**: Name, category, base price, availability, and customizations.
* **Orders**: Customer reference, items list, subtotal, tax, discounts, and order type.
* **Reservations**: Date, time slot, guest count, table number, and status.
* **Payments**: Order reference, amount, transaction ID, and payment status.
* **Inventory**: Ingredient name, stock level, unit, and reorder threshold level.
* **Offers**: Active discount coupons.
* **Reviews**: Product rating (1-5 stars) and comments.

### 7. SYSTEM ALGORITHMS & IMPLEMENTATION DETAILS

#### 7.1 Loyalty Point Accrual Algorithm
When a customer completes an order, the system calculates the loyalty points earned. The points are calculated as $1.00 of total spend equals 1 point accrued.
```
Algorithm: LoyaltyPointAccrual
Input: OrderTotal, CustomerID
Output: Updated LoyaltyPoints Balance

1. Read OrderTotal and CustomerID from completed checkout payload
2. Calculate PointsEarned = Floor(OrderTotal)
3. If PointsEarned > 0 Then
4.   Find Customer document where ID equals CustomerID
5.   Increment Customer.loyaltyPoints by PointsEarned
6.   Save Customer document
7. EndIf
```

#### 7.2 Inventory Depletion Algorithm
To maintain accurate ingredient levels, the system automatically decrements stock levels as items are ordered.
```
Algorithm: InventoryDepletion
Input: OrderItems List
Output: Decremented Stock Levels

1. For Each Item in OrderItems List:
2.   Query Inventory collection where menuItemId matches Item.menuItemId
3.   If Inventory Record Found Then
4.     Calculate NewStockLevel = Max(0, Inventory.stockLevel - Item.quantity)
5.     Update Inventory.stockLevel with NewStockLevel
6.     Save Inventory Record
7.   EndIf
8. EndFor
```

---

### 8. TESTING & QUALITY ASSURANCE
The system was verified using unit, integration, and security testing:
* **Unit Testing**: Verified that auth controllers correctly hashed passwords using bcrypt and generated valid JWT tokens.
* **Integration Testing**: Checked that adding items to the frontend cart calculated subtotals, taxes, and coupon discounts correctly.
* **System Testing**: Simulated complete user journeys (Sign up -> Browse Menu -> Add customized items -> Checkout -> Payment -> Order history update).
* **Security Testing**: Confirmed that administrative APIs rejected requests that lacked a valid admin JWT.

Refer to [testing_matrix.md](file:///c:/Users/Jyothiswar%20Reddy/OneDrive/Desktop/se/testing_matrix.md) for the 50 verified test cases.

---

### 9. RESULTS & SCREENSHOTS PLACEHOLDERS
* **Customer Landing View**: Responsive home screen featuring cozy café branding, order buttons, and table booking options.
* **Customization Drawer**: Slide-out panel allowing users to select coffee sizes (Medium, Large) and adjust sugar levels.
* **Admin Dashboard Overview**: Interface displaying Gross Revenue, Orders count, Customer directory count, and table booking KPIs.

---

### 10. ADVANTAGES
* **Operational Automation**: Replaces paper bills and order pads with digital inputs.
* **Accurate Stock Control**: Real-time inventory tracking reduces ingredient waste and stockouts.
* **Digital Loyalty Engagement**: Incentivizes repeat business by automatically tracking loyalty points in customer profiles.

### 11. LIMITATIONS
* **Offline Dependencies**: Requires an active internet connection to synchronize with the remote database.
* **Simulated Payments**: Uses mock payment gateways instead of production credit card processors.

### 12. FUTURE SCOPE
* **Live Chef KDS (Kitchen Display System)**: A dedicated screen for kitchen staff to view and update order preparation statuses in real time.
* **Native QR Ordering**: QR codes on physical tables to allow customers to order and pay from their seats.
* **AI-Based Analytics**: Predictive modeling to forecast weekend coffee bean and milk usage based on historical order data.

### 13. CONCLUSION
The **Sip & Serve Smart Café Management System** replaces manual café workflows with an automated digital platform. By streamlining ordering, table reservations, inventory management, and loyalty programs, the system improves operational efficiency. The modular client-server architecture ensures the platform is secure, reliable, and easily expandable.

### 14. REFERENCES
1. Pressman, R. S., *Software Engineering: A Practitioner's Approach*, McGraw-Hill.
2. Elmasri, R., & Navathe, S. B., *Fundamentals of Database Systems*, Pearson.
3. Node.js Foundation, *Express Application Guide*, expressjs.com.
