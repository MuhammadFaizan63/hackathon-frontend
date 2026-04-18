// 1. Navbar Active State Management
// Yeh script check karegi ke aap kis page par hain aur navbar links ko active show karegi
document.addEventListener('DOMContentLoaded', function() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link, .nav-pill');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath.split('/').pop()) {
            // Purani active class hatana aur nayi lagana
            document.querySelector('.nav-pill.active')?.classList.remove('active', 'nav-pill');
            link.classList.add('nav-pill', 'active');
        }
    });

    // 2. Create Request Form Handling
    const publishBtn = document.querySelector('.btn-primary');
    if (publishBtn && publishBtn.innerText === 'Publish request') {
        publishBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const requestData = {
                title: document.querySelector('input[placeholder*="Need review"]').value,
                description: document.querySelector('textarea').value,
                tags: document.querySelector('input[placeholder*="JavaScript"]').value,
                category: document.querySelector('select').value,
                urgency: document.querySelectorAll('select')[1].value
            };

            console.log("Sending Request Data to Backend:", requestData);
            alert("Request published successfully! (Check console for data)");
            
            // Yahan aap apna fetch(url, { method: 'POST', ... }) wala code likhenge
        });
    }

    // 3. Messaging System Logic
    const sendMsgBtn = document.querySelector('.send-btn');
    if (sendMsgBtn) {
        sendMsgBtn.addEventListener('click', function() {
            const recipient = document.querySelector('select').value;
            const messageBody = document.querySelector('textarea').value;

            if (!messageBody.trim()) {
                alert("Please write something before sending.");
                return;
            }

            const messageData = {
                to: recipient,
                text: messageBody,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            console.log("Message Sent:", messageData);
            alert("Message sent to " + recipient);
            document.querySelector('textarea').value = ""; // Clear box
        });
    }

    // 4. Profile Update Logic
    const saveProfileBtn = document.querySelector('.save-btn');
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', function() {
            const profileData = {
                name: document.querySelectorAll('input')[0].value,
                location: document.querySelectorAll('input')[1].value,
                skills: document.querySelectorAll('input')[2].value,
                interests: document.querySelectorAll('input')[3].value
            };

            console.log("Updating Profile:", profileData);
            alert("Profile updated successfully!");
        });
    }

    // 5. AI Suggestions Simulation (Interactivity)
    const aiBtn = document.querySelector('.btn-secondary');
    if (aiBtn && aiBtn.innerText === 'Apply AI suggestions') {
        aiBtn.addEventListener('click', function() {
            const desc = document.querySelector('textarea');
            if (desc.value.length > 5) {
                desc.value = "REWRITTEN BY AI: " + desc.value + " (Optimized for clarity and technical accuracy).";
                alert("AI has improved your description!");
            } else {
                alert("Please write a few words first so AI can help.");
            }
        });
    }
});