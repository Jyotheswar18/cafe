# Sip & Serve Café – Debugging & Code Review
## Phase 6: Code Quality, Performance & Security Review

Below is the list of audited codebase issues, identifying their causes and providing code remedies.

---

### Issue 1: CORS Blockage during Frontend Fetch calls
* **Problem**: When the frontend client (running on port 5500 or GitHub Pages) queries the backend Node API server, the browser blocks the network request with a CORS policy violation error.
* **Cause**: The Express backend was not configured to allow cross-origin requests, so it omitted the necessary `Access-Control-Allow-Origin` headers.
* **Solution**: Add the `cors` package middleware to Express.
* **Corrected Code**:
  ```javascript
  const cors = require('cors');
  const app = express();
  app.use(cors());
  ```

---

### Issue 2: Password Storage in Plain Text
* **Problem**: If the database is compromised, user credentials could be exposed directly.
* **Cause**: Storing input passwords directly into MongoDB.
* **Solution**: Hook into Mongoose schema pre-save triggers to encrypt strings with `bcryptjs` (salt rounds of 10).
* **Corrected Code** (from `models/Customer.js`):
  ```javascript
  CustomerSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  });
  ```

---

### Issue 3: Missing Auth Guards on Admin APIs
* **Problem**: Standard customers could query `/api/inventory` or update menu catalog items.
* **Cause**: Lack of role validation checks in Express middleware.
* **Solution**: Implement `adminOnly` route interceptor middleware verifying `req.user.role === 'Admin'`.
* **Corrected Code** (from `middleware/authMiddleware.js`):
  ```javascript
  const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'Admin') {
      next();
    } else {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }
  };
  ```

---

### Issue 4: Dynamic Page Layout Header Code Duplication
* **Problem**: Maintenance overhead of updating navigation bars across 25+ static HTML files.
* **Cause**: Static copy-pasting of HTML headers.
* **Solution**: Place empty `<header id="main-header"></header>` containers in HTML and dynamically render standard menu blocks based on local storage login state inside `main.js`.
* **Corrected Code** (from `js/main.js`):
  ```javascript
  document.addEventListener('DOMContentLoaded', () => {
    const headerContainer = document.getElementById('main-header');
    if (headerContainer) {
      headerContainer.innerHTML = `<!-- Standard Header Layout HTML -->`;
    }
  });
  ```

---

### Issue 5: Missing MongoDB connection error exits
* **Problem**: Node process hangs silently without warning if the MongoDB cluster is offline or configurations are mismatched.
* **Cause**: Omitting `try/catch` wrappers around Mongoose connection calls.
* **Solution**: Add try-catch block wrapping with `process.exit(1)` triggers on connection failures.
* **Corrected Code** (from `config/database.js`):
  ```javascript
  try {
    await mongoose.connect(connUri);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
  ```
