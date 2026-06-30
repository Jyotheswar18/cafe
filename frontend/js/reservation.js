// reservation.js - Submit bookings and list customer histories
const handleReservationSubmit = async (event) => {
  event.preventDefault();
  const date = document.getElementById('res-date').value;
  const timeSlot = document.getElementById('res-time').value;
  const guestCount = document.getElementById('res-guests').value;
  const specialRequests = document.getElementById('res-requests').value;

  const alertDiv = document.getElementById('reservation-alert');
  alertDiv.style.display = 'none';

  try {
    const res = await fetch(`${API_URL}/reservations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ date, timeSlot, guestCount, specialRequests })
    });
    const data = await res.json();

    if (data.success) {
      alertDiv.className = 'alert alert-success';
      alertDiv.innerText = `Table reserved successfully! Table Number allocated: ${data.reservation.tableNumber}`;
      alertDiv.style.display = 'block';
      
      // Clear forms
      document.getElementById('reservation-form').reset();
      fetchReservationHistory();
    } else {
      alertDiv.className = 'alert alert-danger';
      alertDiv.innerText = data.message;
      alertDiv.style.display = 'block';
    }
  } catch (error) {
    console.error('Error reserving table:', error);
    alertDiv.className = 'alert alert-danger';
    alertDiv.innerText = 'Service error. Try again.';
    alertDiv.style.display = 'block';
  }
};

const fetchReservationHistory = async () => {
  const container = document.getElementById('reservations-history-container');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/reservations/history`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();

    if (data.success) {
      const bookings = data.reservations;
      if (bookings.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--gray); padding: 2rem 0;">No reservation bookings logged.</p>`;
        return;
      }

      container.innerHTML = bookings.map(booking => `
        <div class="list-item" style="background: var(--white); border-radius: var(--radius-sm); margin-bottom: 1rem; padding: 1.2rem;">
          <div>
            <h4 style="font-family: var(--font-body); font-size: 1.1rem;">Table #${booking.tableNumber} Booking</h4>
            <p style="font-size: 0.85rem; color: var(--gray);">${new Date(booking.date).toLocaleDateString()} at ${booking.timeSlot}</p>
            <p style="font-size: 0.9rem;">Guests Count: <strong>${booking.guestCount}</strong></p>
          </div>
          <div style="text-align: right; display: flex; flex-direction: column; gap: 0.5rem; align-items: flex-end;">
            <span class="status-badge status-${booking.status.toLowerCase()}">${booking.status}</span>
            ${booking.status === 'Booked' ? `
              <button onclick="cancelBooking('${booking._id}')" class="btn btn-outline" style="padding: 0.3rem 0.8rem; font-size: 0.8rem; border-color: var(--danger); color: var(--danger);">Cancel</button>
            ` : ''}
          </div>
        </div>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading bookings history:', error);
  }
};

const cancelBooking = async (id) => {
  if (!confirm('Are you sure you want to cancel this table booking?')) return;

  try {
    const res = await fetch(`${API_URL}/reservations/${id}/cancel`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();

    if (data.success) {
      alert('Table reservation cancelled successfully.');
      fetchReservationHistory();
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error('Error cancelling booking:', error);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const token = getAuthToken();
  if (!token) return;

  const resForm = document.getElementById('reservation-form');
  if (resForm) resForm.addEventListener('submit', handleReservationSubmit);

  fetchReservationHistory();
});
