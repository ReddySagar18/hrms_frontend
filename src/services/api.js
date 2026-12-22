const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export async function apiRequest(
    endpoint,
    options = {}
) {
    const token = sessionStorage.getItem('access_token');

    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...options,
            headers,
        }
    );

    if (response.status === 401) {
        sessionStorage.removeItem('access_token');
        sessionStorage.removeItem('role');
        sessionStorage.removeItem('employee_id');

        window.location.href = '/login';

        throw new Error('Session expired. Please login again.');
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || 'Request failed'
        );
    }

    return data;
}