import { apiRequest } from './api';

export function getEmployees() {
    return apiRequest('/employees/');
}

export function getMyProfile() {
    return apiRequest('/employees/me');
}

export function getEmployee(employeeId) {
    return apiRequest(`/employees/${employeeId}`);
}

export function createEmployee(data) {
    return apiRequest('/employees/', {
        method: 'POST',
        body: JSON.stringify(data),
        
    });
}

export function updateEmployee(employeeId, data) {
    return apiRequest(`/employees/${employeeId}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
    });
}

export function deleteEmployee(employeeId) {
    return apiRequest(`/employees/${employeeId}`, {
        method: 'DELETE',
    });
}

export function activateEmployee(data) {
    return apiRequest('/employees/activate', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}