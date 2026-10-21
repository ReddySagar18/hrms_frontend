import { apiRequest } from './api';

export function getDepartments() {
    return apiRequest('/departments/');
}

export function getDepartment(departmentId) {
    return apiRequest(`/departments/${departmentId}`);
}

export function createDepartment(data) {
    return apiRequest('/departments/', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export function updateDepartment(departmentId, data) {
    return apiRequest(`/departments/${departmentId}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
    });
}