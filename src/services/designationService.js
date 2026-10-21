import { apiRequest } from './api';

export function getDesignations() {
    return apiRequest('/designations/');
}

export function createDesignation(data) {
    return apiRequest('/designations/', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export function updateDesignation(designationId, data) {
    return apiRequest(`/designations/${designationId}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
    });
}