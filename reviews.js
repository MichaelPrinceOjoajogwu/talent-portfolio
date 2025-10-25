// Reviews Management
let reviews = [];
let currentReviewId = null;

// Initialize reviews functionality
document.addEventListener('DOMContentLoaded', () => {
    initializeReviews();
    setupReviewListeners();
});

function initializeReviews() {
    // Load reviews from localStorage if available
    const savedReviews = localStorage.getItem('clientReviews');
    if (savedReviews) {
        reviews = JSON.parse(savedReviews);
        renderReviews();
        updateReviewStats();
    }
}

function setupReviewListeners() {
    // Add Review Button
    document.getElementById('add-review-btn').addEventListener('click', () => {
        currentReviewId = null;
        document.getElementById('review-modal-title').textContent = 'Add Client Review';
        document.getElementById('review-form').reset();
        resetRatingStars();
        showModal('review-modal');
    });

    // Cancel Review Button
    document.getElementById('cancel-review').addEventListener('click', () => {
        hideModal('review-modal');
    });

    // Review Form Submission
    document.getElementById('review-form').addEventListener('submit', (e) => {
        e.preventDefault();
        saveReview();
    });

    // Rating Star Interaction
    setupRatingStars();
}

function setupRatingStars() {
    const ratingStars = document.querySelectorAll('.rating-input i');
    
    ratingStars.forEach(star => {
        star.addEventListener('mouseover', () => {
            const rating = parseInt(star.dataset.rating);
            highlightStars(rating);
        });

        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            setRating(rating);
        });
    });

    document.querySelector('.rating-input').addEventListener('mouseleave', () => {
        const currentRating = parseInt(document.querySelector('.rating-input').dataset.currentRating) || 0;
        highlightStars(currentRating);
    });
}

function highlightStars(rating) {
    document.querySelectorAll('.rating-input i').forEach((star, index) => {
        star.className = index < rating ? 'fas fa-star' : 'far fa-star';
    });
}

function setRating(rating) {
    document.querySelector('.rating-input').dataset.currentRating = rating;
    highlightStars(rating);
}

function resetRatingStars() {
    document.querySelector('.rating-input').dataset.currentRating = '0';
    highlightStars(0);
}

function saveReview() {
    const reviewData = {
        id: currentReviewId || Date.now(),
        clientName: document.getElementById('review-client-name').value,
        company: document.getElementById('review-company').value,
        rating: parseInt(document.querySelector('.rating-input').dataset.currentRating) || 5,
        text: document.getElementById('review-text').value,
        date: document.getElementById('review-date').value,
        timestamp: Date.now()
    };

    if (currentReviewId) {
        // Update existing review
        const index = reviews.findIndex(r => r.id === currentReviewId);
        if (index !== -1) {
            reviews[index] = reviewData;
        }
    } else {
        // Add new review
        reviews.push(reviewData);
    }

    // Save to localStorage and update UI
    localStorage.setItem('clientReviews', JSON.stringify(reviews));
    renderReviews();
    updateReviewStats();
    hideModal('review-modal');
}

function renderReviews() {
    const reviewsList = document.getElementById('reviews-list');
    reviewsList.innerHTML = '';

    // Sort reviews by date (newest first)
    const sortedReviews = [...reviews].sort((a, b) => b.timestamp - a.timestamp);

    sortedReviews.forEach(review => {
        const reviewElement = createReviewElement(review);
        reviewsList.appendChild(reviewElement);
    });
}

function createReviewElement(review) {
    const reviewDiv = document.createElement('div');
    reviewDiv.className = 'review-card';
    reviewDiv.innerHTML = `
        <div class="review-header">
            <div class="client-info">
                <h4>${escapeHtml(review.clientName)}</h4>
                ${review.company ? `<span class="company">${escapeHtml(review.company)}</span>` : ''}
            </div>
            <div class="review-actions">
                <button onclick="editReview(${review.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteReview(${review.id})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        </div>
        <div class="review-rating">
            ${generateStars(review.rating)}
        </div>
        <div class="review-text">${escapeHtml(review.text)}</div>
        <div class="review-date">Project Date: ${formatDate(review.date)}</div>
    `;
    return reviewDiv;
}

function updateReviewStats() {
    if (reviews.length === 0) {
        document.querySelector('.average-rating .rating-number').textContent = '0.0';
        document.querySelector('.total-reviews').textContent = 'No reviews yet';
        return;
    }

    // Calculate average rating
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = (totalRating / reviews.length).toFixed(1);

    // Update UI
    document.querySelector('.average-rating .rating-number').textContent = averageRating;
    document.querySelector('.total-reviews').textContent = `Based on ${reviews.length} review${reviews.length === 1 ? '' : 's'}`;

    // Update rating breakdown
    const ratingCounts = Array(5).fill(0);
    reviews.forEach(review => ratingCounts[review.rating - 1]++);

    ratingCounts.forEach((count, index) => {
        const percentage = (count / reviews.length) * 100;
        const barElement = document.querySelector(`.rating-bar:nth-child(${5 - index}) .progress-bar div`);
        const countElement = document.querySelector(`.rating-bar:nth-child(${5 - index}) span:last-child`);
        
        barElement.style.width = `${percentage}%`;
        countElement.textContent = count;
    });
}

function editReview(reviewId) {
    const review = reviews.find(r => r.id === reviewId);
    if (!review) return;

    currentReviewId = reviewId;
    document.getElementById('review-modal-title').textContent = 'Edit Review';
    document.getElementById('review-client-name').value = review.clientName;
    document.getElementById('review-company').value = review.company;
    document.getElementById('review-text').value = review.text;
    document.getElementById('review-date').value = review.date;
    setRating(review.rating);
    showModal('review-modal');
}

function deleteReview(reviewId) {
    if (confirm('Are you sure you want to delete this review?')) {
        reviews = reviews.filter(r => r.id !== reviewId);
        localStorage.setItem('clientReviews', JSON.stringify(reviews));
        renderReviews();
        updateReviewStats();
    }
}

// Utility Functions
function generateStars(rating) {
    return Array(5).fill(0).map((_, index) => 
        `<i class="fas fa-star${index < rating ? '' : '-o'}" style="color: ${index < rating ? '#ffc107' : '#dee2e6'}"></i>`
    ).join('');
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function hideModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}