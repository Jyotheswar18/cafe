// auth.js - Sign Up, Log In, session validations
const handleRegister = async (event) => {
  event.preventDefault();
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const phone = document.getElementById('reg-phone').value;
  const address = document.getElementById('reg-address').value;

  const errorDiv = document.getElementById('auth-error');
  errorDiv.style.display = 'none';

  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone, address })
    });
    const data = await res.json();

    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      // Redirect to Home page (home.html) on successful register
      window.location.href = 'home.html';
    } else {
      errorDiv.innerText = data.message;
      errorDiv.style.display = 'block';
    }
  } catch (error) {
    console.error('Registration error:', error);
    errorDiv.innerText = 'Unable to connect to server.';
    errorDiv.style.display = 'block';
  }
};

const handleLogin = async (event) => {
  event.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const roleSelect = document.getElementById('login-role');
  const role = roleSelect ? roleSelect.value : 'Customer';

  const errorDiv = document.getElementById('auth-error');
  errorDiv.style.display = 'none';

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role })
    });
    const data = await res.json();

    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      // Redirect to Home page (home.html) on successful login
      window.location.href = 'home.html';
    } else {
      errorDiv.innerText = data.message;
      errorDiv.style.display = 'block';
    }
  } catch (error) {
    console.error('Login error:', error);
    errorDiv.innerText = 'Unable to connect to server.';
    errorDiv.style.display = 'block';
  }
};
