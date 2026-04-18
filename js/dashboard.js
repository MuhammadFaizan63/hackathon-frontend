document.addEventListener('DOMContentLoaded', () => {
    // 1. Check if token exists
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'auth.html';
        return;
    }

    // 2. Load Requests from Backend
    fetchRequests();
});

async function fetchRequests() {
    try {
        const res = await fetch(`${API_BASE_URL}/explore`); // Match with your route
        const result = await res.json();

        // Note: Check karein agar backend 'success' bhej raha hai ya direct array
        if (result.success) {
            renderCards(result.requests || result.data); 
        } else {
            renderCards(result); // Agar direct array bhej raha hai backend
        }
    } catch (err) {
        console.error("Fetch Error:", err);
    }
}

function renderCards(requests) {
    const feed = document.getElementById('requestFeed');
    feed.innerHTML = '';

    requests.forEach(req => {
        const card = `
            <div class="request-card">
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <span class="status-badge">${req.category || 'Request'}</span>
                    <span style="font-size: 12px; color: #999;">2h ago</span>
                </div>
                <h3 style="margin: 0 0 10px 0;">${req.title}</h3>
                <div style="margin-bottom: 20px;">
                    ${req.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                </div>
                <button class="btn-primary" style="width: 100%; padding: 10px; font-size: 14px; background: #f3f4f6; color: var(--text-dark);">View Details</button>
            </div>
        `;
        feed.innerHTML += card;
    });
}

function logout() {
    localStorage.clear();
    window.location.href = 'auth.html';
}