// dashboard.js - Customer Account details loader
const loadCustomerProfileData = async () => {
  const nameEl = document.getElementById('dash-user-name');
  const emailEl = document.getElementById('dash-user-email');
  const pointsEl = document.getElementById('dash-user-points');
  const avatarEl = document.getElementById('dash-user-avatar');

  if (!nameEl) return;

  try {
    const res = await fetch(`${API_URL}/auth/profile`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();

    if (data.success) {
      const user = data.user;
      
      // Update local storage copy
      localStorage.setItem('user', JSON.stringify(user));

      nameEl.innerText = user.name;
      emailEl.innerText = user.email;
      if (pointsEl) pointsEl.innerText = user.loyaltyPoints || 0;
      if (avatarEl) avatarEl.innerText = user.name.charAt(0).toUpperCase();

      // Dynamically update greeting, member badge avatar, and badge name if present on page
      const greetingNameEl = document.getElementById('dash-greeting-name');
      if (greetingNameEl) {
        const firstName = user.name.trim().split(/\s+/)[0];
        greetingNameEl.innerText = firstName;
      }
      const badgeNameEl = document.getElementById('dash-badge-name');
      if (badgeNameEl) {
        badgeNameEl.innerText = user.name;
      }
      const badgeAvatarEl = document.getElementById('dash-badge-avatar');
      if (badgeAvatarEl) {
        badgeAvatarEl.innerText = user.name.charAt(0).toUpperCase();
      }

      // Pre-fill edit forms
      const editName = document.getElementById('profile-name');
      const editPhone = document.getElementById('profile-phone');
      const editAddress = document.getElementById('profile-address');

      if (editName) editName.value = user.name || '';
      if (editPhone) editPhone.value = user.phone || '';
      if (editAddress) editAddress.value = user.address || '';
    }
  } catch (error) {
    console.error('Error fetching profile detail:', error);
  }
};

const handleProfileUpdate = async (event) => {
  event.preventDefault();
  const name = document.getElementById('profile-name').value;
  const phone = document.getElementById('profile-phone').value;
  const address = document.getElementById('profile-address').value;
  const alertDiv = document.getElementById('profile-alert');
  if (alertDiv) alertDiv.style.display = 'none';

  try {
    const res = await fetch(`${API_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ name, phone, address })
    });
    const data = await res.json();

    if (data.success) {
      if (alertDiv) {
        alertDiv.className = 'alert alert-success';
        alertDiv.innerText = 'Profile details updated successfully!';
        alertDiv.style.display = 'block';
      }
      loadCustomerProfileData();
    } else {
      if (alertDiv) {
        alertDiv.className = 'alert alert-danger';
        alertDiv.innerText = data.message;
        alertDiv.style.display = 'block';
      }
    }
  } catch (error) {
    console.error('Error updating profile:', error);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const token = getAuthToken();
  if (!token) {
    window.location.href = 'index.html';
    return;
  }

  loadCustomerProfileData();

  const profileForm = document.getElementById('profile-edit-form');
  if (profileForm) profileForm.addEventListener('submit', handleProfileUpdate);
});
