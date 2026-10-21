
// src/services/assetService.js

import { apiRequest } from './api';

// Fetch all assets.
export function getAssets() {
    return apiRequest('/assets/');
}

// Fetch one asset by ID.
export function getAsset(assetId) {
    return apiRequest(`/assets/${encodeURIComponent(assetId)}`);
}

// Create an asset.
export function createAsset(data) {
    return apiRequest('/assets/', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

// Update asset details.
export function updateAsset(assetId, data) {
    return apiRequest(`/assets/${encodeURIComponent(assetId)}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
    });
}

// Retire an unassigned asset.
export function retireAsset(assetId) {
    return apiRequest(
        `/assets/${encodeURIComponent(assetId)}/retire`,
        {
            method: 'PATCH',
        }
    );
}

// Assign an active, unassigned asset to an employee.
export function assignAsset(assetId, employeeId) {
    return apiRequest(
        `/assets/${encodeURIComponent(assetId)}/assign`,
        {
            method: 'POST',
            body: JSON.stringify({
                employee_id: employeeId,
            }),
        }
    );
}

// Return an asset from the specified employee.
export function returnAsset(assetId, employeeId) {
    return apiRequest('/assets/return', {
        method: 'POST',
        body: JSON.stringify({
            asset_id: assetId,
            employee_id: employeeId,
        }),
    });
}

// Replace an employee's old asset with a new asset.
export function replaceAsset(oldAssetId, newAssetId, employeeId) {
    return apiRequest('/assets/replace', {
        method: 'POST',
        body: JSON.stringify({
            old_asset_id: oldAssetId,
            new_asset_id: newAssetId,
            employee_id: employeeId,
        }),
    });
}

// Fetch assets assigned to an employee.
export function getEmployeeAssets(employeeId) {
    return apiRequest(
        `/assets/employee/${encodeURIComponent(employeeId)}`
    );
}
