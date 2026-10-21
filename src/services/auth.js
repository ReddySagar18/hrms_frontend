export function logout() {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('role');
    sessionStorage.removeItem('employee_id');

    window.location.href = '/login';
}