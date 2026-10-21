
import { apiRequest } from './api';

export function getTeams() {
    return apiRequest('/teams/');
}

export function createTeam(data) {
    return apiRequest('/teams/', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export function updateTeam(teamId, data) {
    return apiRequest(`/teams/${teamId}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
    });
}

