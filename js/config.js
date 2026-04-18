const API_BASE_URL = "http://localhost:5000/api/v1";

// Helper function to get token
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};