// notifications.js - Simulates notification centers for orders and reservation milestones
const notificationsList = [
  {
    id: 1,
    title: "Order Prepared! 🎉",
    message: "Your Espresso and Sandwich order is ready for pick up at the counter.",
    time: "Just now"
  },
  {
    id: 2,
    title: "Table Booking Confirmed 📅",
    message: "Your table reservation for 4 guests has been confirmed for 7:00 PM.",
    time: "2 hours ago"
  },
  {
    id: 3,
    title: "Loyalty Tier Reached 🏆",
    message: "Congratulations! You have crossed 100 reward points and unlocked Silver Status.",
    time: "Yesterday"
  }
];

const loadNotifications = () => {
  const container = document.getElementById('notifications-container');
  if (!container) return;

  container.innerHTML = notificationsList.map(notif => `
    <div class="list-item" style="background: var(--white); border-radius: var(--radius-sm); margin-bottom: 1rem; padding: 1.2rem;">
      <div>
        <h4 style="font-family: var(--font-body); font-size: 1.15rem; color: var(--dark);">${notif.title}</h4>
        <p style="font-size: 0.95rem; color: var(--gray);">${notif.message}</p>
        <span style="font-size: 0.75rem; color: var(--primary); font-weight: 500;">${notif.time}</span>
      </div>
    </div>
  `).join('');
};

document.addEventListener('DOMContentLoaded', loadNotifications);
