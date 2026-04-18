// landing.js

// Backend API ka URL (Check your config.js)
const API_URL = typeof API_BASE_URL !== 'undefined' ? API_BASE_URL : 'http://localhost:5000/api';

async function initLandingPage() {
    console.log("Helplytics Landing Page Initialized...");
    
    // 1. Fetch Featured Requests (Latest 3)
    await loadFeaturedRequests();
    
    // 2. Setup Action Buttons
    setupEventListeners();
}

async function loadFeaturedRequests() {
    const feedContainer = document.getElementById('requestFeed');
    
    try {
        // API Call to get requests (limit to 3 for landing page)
        const response = await fetch(`${API_URL}/explore-feed?limit=3`);
        const result = await response.json();

        if (result.success && result.data.length > 0) {
            renderCards(result.data, feedContainer);
        } else {
            // Agar backend empty hai toh dummy data dikha dein (Testing ke liye)
            renderDummyCards(feedContainer);
        }
    } catch (error) {
        console.error("Error fetching feed:", error);
        renderDummyCards(feedContainer); // Fallback to dummy data on error
    }
}

function renderCards(requests, container) {
    container.innerHTML = requests.map(req => `
        <div class="req-card">
            <div style="display: flex; gap: 8px; margin-bottom: 20px;">
                <span style="background: #e0f2f1; color: #00897b; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;">${req.category || 'Web Dev'}</span>
                <span style="background: #fee2e2; color: #ef4444; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;">${req.urgency || 'High'}</span>
                <span style="background: #f3f4f6; color: #374151; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;">Open</span>
            </div>
            
            <h3 style="font-size: 18px; font-weight: 800; margin-bottom: 12px; color: #111;">${req.title}</h3>
            <p style="color: #666; font-size: 14px; margin-bottom: 25px; min-height: 42px;">
                ${req.description.length > 100 ? req.description.substring(0, 100) + '...' : req.description}
            </p>
            
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f0f0f0; pt: 20px; margin-top: 10px; padding-top: 15px;">
                <div>
                    <div style="font-weight: 800; font-size: 14px;">${req.userId?.userName || 'Anonymous'}</div>
                    <div style="color: #999; font-size: 11px; margin-top: 2px;">Karachi • 1 helper interested</div>
                </div>
                <button onclick="window.location.href='auth.html'" class="btn-post" style="padding: 10px 18px; font-size: 12px; background: #fff;">
                    Open details
                </button>
            </div>
        </div>
    `).join('');
}

function renderDummyCards(container) {
    // Ye tab chalega jab backend connect nahi hoga (image jaisa dikhane ke liye)
    const dummyData = [
        { title: "Need help making my portfolio responsive", category: "Web Development", urgency: "High", desc: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before demo day." },
        { title: "Looking for Figma feedback on a poster", category: "Design", urgency: "Medium", desc: "I have a draft poster for a campus community event and want sharper hierarchy." },
        { title: "Node.js MongoDB Auth troubleshooting", category: "Backend", urgency: "High", desc: "Struggling with JWT token verification in my Todo application." }
    ];

    container.innerHTML = dummyData.map(d => `
        <div class="req-card">
            <div style="display: flex; gap: 8px; margin-bottom: 20px;">
                <span style="background: #e0f2f1; color: #00897b; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;">${d.category}</span>
                <span style="background: #fee2e2; color: #ef4444; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;">${d.urgency}</span>
                <span style="background: #f3f4f6; color: #374151; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;">Open</span>
            </div>
            <h3 style="font-size: 18px; font-weight: 800; margin-bottom: 12px;">${d.title}</h3>
            <p style="color: #666; font-size: 14px; margin-bottom: 25px;">${d.desc}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f0f0f0; padding-top: 15px;">
                <div>
                    <div style="font-weight: 800; font-size: 14px;">Ayesha Khan</div>
                    <div style="color: #999; font-size: 11px;">Karachi • 1 helper</div>
                </div>
                <button class="btn-post" style="padding: 10px 18px; font-size: 12px;">Open details</button>
            </div>
        </div>
    `).join('');
}

function setupEventListeners() {
    // Join button logic
    const joinBtn = document.querySelector('.btn-join');
    if (joinBtn) {
        joinBtn.addEventListener('click', () => {
            window.location.href = 'auth.html';
        });
    }

    // Demo button logic
    const demoBtn = document.querySelector('.btn-demo');
    if (demoBtn) {
        demoBtn.addEventListener('click', () => {
            alert("Starting product tour... Please wait.");
        });
    }
}

// Start everything when page loads
document.addEventListener('DOMContentLoaded', initLandingPage);