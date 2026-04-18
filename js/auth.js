let isLogin = true;

// 1. Toggle between Login and Signup
function toggleMode() {
    isLogin = !isLogin;
    const signupFields = document.getElementById('signup-fields');
    const formTitle = document.getElementById('form-title');
    const mainBtn = document.getElementById('main-btn');
    const toggleMsg = document.getElementById('toggle-msg');
    const toggleLink = document.getElementById('toggle-link');

    if (isLogin) {
        signupFields.style.display = 'none';
        formTitle.innerText = "Authenticate your community profile";
        mainBtn.innerText = "Continue to dashboard";
        toggleMsg.innerText = "Don't have an account?";
        toggleLink.innerText = "Signup";
    } else {
        signupFields.style.display = 'block';
        formTitle.innerText = "Create your community profile";
        mainBtn.innerText = "Create Account";
        toggleMsg.innerText = "Already have an account?";
        toggleLink.innerText = "Login";
    }
}

// 2. Handle Login/Signup Submission
document.getElementById('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const userName = document.getElementById('userName').value;

    const endpoint = isLogin ? '/login' : '/signup';
    const payload = isLogin ? { email, password } : { userName, email, password };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        // Check if user needs verification (403 or message check)
        if (response.status === 403 || (result.message && result.message.toLowerCase().includes('verify'))) {
            alert("Please verify your account first. Check your email for OTP.");
            document.getElementById('otp-section').style.display = 'block';
            return;
        }

        if (result.success) {
            if (isLogin) {
                localStorage.setItem('token', result.token);
                localStorage.setItem('user', JSON.stringify(result.user));
                window.location.href = 'index.html';
            } else {
                alert("Signup successful! OTP sent to your email.");
                document.getElementById('otp-section').style.display = 'block';
            }
        } else {
            alert(result.message || "Error occurred");
        }
    } catch (error) {
        console.error("Auth Error:", error);
        alert("Server connection failed.");
    }
});

// 3. Handle OTP Verification
async function handleVerify() {
    const email = document.getElementById('email').value;
    const otp = document.getElementById('otpCode').value;

    if (!otp) return alert("Enter OTP first");

    try {
        const response = await fetch(`${API_BASE_URL}/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp })
        });

        const result = await response.json();

        if (result.success) {
            alert("Account verified successfully! You can now login.");
            document.getElementById('otp-section').style.display = 'none';
            if (!isLogin) toggleMode(); // Switch to login mode
        } else {
            alert(result.message || "Invalid OTP");
        }
    } catch (error) {
        alert("Verification failed.");
    }
}