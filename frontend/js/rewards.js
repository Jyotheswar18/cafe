// rewards.js - Handle loyalty points display and milestones progress
const loadLoyaltyStatus = async () => {
  const pointsVal = document.getElementById('loyalty-points-value');
  const pointsCashVal = document.getElementById('loyalty-cash-value');
  const progressEl = document.getElementById('loyalty-progress-fill');

  if (!pointsVal) return;

  try {
    const res = await fetch(`${API_URL}/rewards/status`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();

    if (data.success) {
      const points = data.loyaltyPoints;
      pointsVal.innerText = points;
      
      const cashValue = (points * 0.1).toFixed(2); // $0.10 value per point
      if (pointsCashVal) pointsCashVal.innerText = `$${cashValue}`;

      // Max scale milestone of 500 points
      if (progressEl) {
        const percentage = Math.min(100, (points / 500) * 100);
        progressEl.style.width = `${percentage}%`;
      }
    }
  } catch (error) {
    console.error('Error fetching loyalty data:', error);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const token = getAuthToken();
  if (!token) return;

  loadLoyaltyStatus();
});
