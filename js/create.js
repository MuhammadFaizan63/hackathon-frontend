// // AI Simulation Logic (For UI experience)
// function simulateAI() {
//     const desc = document.getElementById('reqDesc').value.toLowerCase();
//     const aiBox = document.getElementById('aiBox');
//     const tagContainer = document.getElementById('tagContainer');

//     const keywords = {
//         'react': 'Frontend',
//         'node': 'Backend',
//         'mongodb': 'Database',
//         'design': 'UI/UX',
//         'css': 'Styling',
//         'bug': 'Debugging',
//         'python': 'Data Science'
//     };

//     let foundTags = [];
//     for (let key in keywords) {
//         if (desc.includes(key)) foundTags.push(keywords[key]);
//     }

//     if (foundTags.length > 0) {
//         aiBox.style.display = 'block';
//         tagContainer.innerHTML = foundTags.map(t => `<span class="tag-pill">${t}</span>`).join('');
//     } else {
//         aiBox.style.display = 'none';
//     }
// }

// // Handle Form Submission
// document.getElementById('requestForm').addEventListener('submit', async (e) => {
//     e.preventDefault();

//     const title = document.getElementById('reqTitle').value;
//     const description = document.getElementById('reqDesc').value;
//     const category = document.getElementById('reqCategory').value;

//     // Payload exactly matching your updated backend controller
//     const payload = { 
//         title, 
//         description, 
//         category, 
//         urgency: "Low" // Backend isse khud 'High' kar dega agar description mein 'urgent' hua
//     };
    
//     try {
//         // API_BASE_URL config.js se aa rha hai
//         const response = await fetch(`${API_BASE_URL}/create-request`, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//                 // Authorization header removed because we're using Hardcoded ID in backend for Hackathon
//             },
//             body: JSON.stringify(payload)
//         });

//         const result = await response.json();

//         if (result.success) {
//             alert("✨ Request posted successfully! AI has processed your request.");
//             window.location.href = 'index.html'; // Redirecting to Dashboard
//         } else {
//             // Agar backend crash kare ya ID na mile toh message dikhayega
//             alert("Backend Error: " + result.message);
//         }
//     } catch (err) {
//         console.error("Submission Error:", err);
//         alert("Failed to connect to server. Make sure your Backend is running!");
//     }
// });