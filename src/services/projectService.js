
import { apiRequest } from './api';

// Fetch all projects.
export function getProjects() {
    return apiRequest('/projects/');
}

// Fetch one project.
export function getProject(projectId) {
    return apiRequest(
        `/projects/${encodeURIComponent(projectId)}`
    );
}

// Create a project.
export function createProject(data) {
    return apiRequest('/projects/', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

// Update project details.
export function updateProject(projectId, data) {
    return apiRequest(
        `/projects/${encodeURIComponent(projectId)}`,
        {
            method: 'PATCH',
            body: JSON.stringify(data),
        }
    );
}

// Archive a project.
export function archiveProject(projectId) {
    return apiRequest(
        `/projects/${encodeURIComponent(projectId)}/archive`,
        {
            method: 'PATCH',
        }
    );
}

// Assign an employee to a project.
export function assignEmployeeToProject(projectId, employeeId) {
    return apiRequest(
        `/projects/${encodeURIComponent(projectId)}/employees/${encodeURIComponent(employeeId)}`,
        {
            method: 'POST',
        }
    );
}

// Remove an employee from a project.
export function removeEmployeeFromProject(projectId, employeeId) {
    return apiRequest(
        `/projects/${encodeURIComponent(projectId)}/employees/${encodeURIComponent(employeeId)}`,
        {
            method: 'DELETE',
        }
    );
}

// Fetch employees assigned to a project.
export function getProjectEmployees(projectId) {
    return apiRequest(
        `/projects/${encodeURIComponent(projectId)}/employees`
    );
}

// Fetch projects assigned to an employee.
export function getEmployeeProjects(employeeId) {
    return apiRequest(
        `/projects/employee/${encodeURIComponent(employeeId)}`
    );
}
