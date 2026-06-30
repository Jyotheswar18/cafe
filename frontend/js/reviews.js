// reviews.js - Handle reviews display and submittals
const submitReview = async (event) => {
  event.preventDefault();
  const rating = document.getElementById('review-rating').value;
  const comment = document.getElementById('review-comment').value;
  const alertDiv = document.getElementById('review-alert');
  if (alertDiv) alertDiv.style.display = 'none';

  try {
    const res = await fetch(`${API_URL}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ rating: parseInt(rating), comment })
    });
    const data = await res.json();

    if (data.success) {
      if (alertDiv) {
        alertDiv.className = 'alert alert-success';
        alertDiv.innerText = 'Review submitted successfully!';
        alertDiv.style.display = 'block';
      }
      document.getElementById('review-form').reset();
      fetchReviewsList();
    } else {
      if (alertDiv) {
        alertDiv.className = 'alert alert-danger';
        alertDiv.innerText = data.message;
        alertDiv.style.display = 'block';
      }
    }
  } catch (error) {
    console.error('Error submitting review:', error);
  }
};

const fetchReviewsList = async () => {
  const container = document.getElementById('reviews-list-container');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/reviews/admin`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();

    if (data.success) {
      const reviews = data.reviews;
      if (reviews.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--gray); padding: 2rem 0;">No reviews posted yet.</p>`;
        return;
      }

      container.innerHTML = reviews.map(review => {
        const starRating = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        return `
          <div class="list-item" style="background: var(--white); border-radius: var(--radius-sm); margin-bottom: 1rem; padding: 1.2rem; display: block;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <h4 style="font-family: var(--font-body); font-size: 1.05rem;">${review.customerId?.name || 'Anonymous Customer'}</h4>
              <span style="color: var(--primary); font-size: 1.1rem; font-weight: 700;">${starRating}</span>
            </div>
            <p style="font-size: 0.95rem; color: var(--dark);">${review.comment}</p>
            <p style="font-size: 0.75rem; color: var(--gray); margin-top: 0.5rem;">Posted on ${new Date(review.createdAt).toLocaleDateString()}</p>
          </div>
        `;
      }).join('');
    }
  } catch (error) {
    console.error('Error loading reviews list:', error);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const rForm = document.getElementById('review-form');
  if (rForm) rForm.addEventListener('submit', submitReview);

  fetchReviewsList();
});
