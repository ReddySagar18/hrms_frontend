import { useEffect, useState } from 'react';
import { getEmployees,createEmployee,getEmployee,updateEmployee, } from '../services/employeeService';
import './HREmployees.css';

function HREmployees() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [viewLoading, setViewLoading] = useState(false);
    const [viewError, setViewError] = useState('');
    const [showEditModal, setShowEditModal] = useState(false);
    const [editLoading, setEditLoading] = useState(false);
    const [editError, setEditError] = useState('');
    const [editForm, setEditForm] = useState({});
async function handleEditEmployee(employeeId) {
    setEditLoading(true);
    setEditError('');

    try {
        const data = await getEmployee(employeeId);

        setEditForm({
            first_name: data.first_name || '',
            last_name: data.last_name || '',
            personal_email: data.personal_email || '',
            phone: data.phone || '',
            department_id: data.department_id || '',
            designation_id: data.designation_id || '',
            employment_type_id: data.employment_type_id || '',
            team_id: data.team_id || '',
            date_of_birth: data.date_of_birth || '',
            gender: data.gender || '',
        });

        setSelectedEmployee(data);
        setShowEditModal(true);
    } catch (error) {
        setEditError(error.message);
    } finally {
        setEditLoading(false);
    }
}


async function handleUpdateEmployee(event) {
    event.preventDefault();

    setEditLoading(true);
    setEditError('');

    try {
        const payload = {
            first_name: editForm.first_name,
            last_name: editForm.last_name,
            personal_email: editForm.personal_email,
            phone: editForm.phone || null,
            department_id: editForm.department_id || null,
            designation_id: editForm.designation_id
                ? Number(editForm.designation_id)
                : null,
            employment_type_id: editForm.employment_type_id
                ? Number(editForm.employment_type_id)
                : null,
            team_id: editForm.team_id || null,
            date_of_birth: editForm.date_of_birth || null,
            gender: editForm.gender || null,
        };

        await updateEmployee(
            selectedEmployee.employee_id,
            payload
        );

        const updatedEmployees = await getEmployees();
        setEmployees(updatedEmployees);

        setShowEditModal(false);
        setSelectedEmployee(null);
        setEditForm({});
    } catch (error) {
        setEditError(error.message);
    } finally {
        setEditLoading(false);
    }
}


function handleEditChange(event) {
    const { name, value } = event.target;

    setEditForm((previous) => ({
        ...previous,
        [name]: value,
    }));
}
async function handleViewEmployee(employeeId) {
    setViewLoading(true);
    setViewError('');
    setShowViewModal(true);

    try {
        const data = await getEmployee(employeeId);
        setSelectedEmployee(data);
    } catch (error) {
        setViewError(error.message);
    } finally {
        setViewLoading(false);
    }
}
    useEffect(() => {
        async function loadEmployees() {
            try {
                const data = await getEmployees();
                setEmployees(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadEmployees();
    }, []);

    const filteredEmployees = employees.filter((employee) => {
        const searchText = search.toLowerCase();

        const fullName =
            `${employee.first_name} ${employee.last_name}`.toLowerCase();

        return (
            fullName.includes(searchText) ||
            employee.employee_id
                ?.toLowerCase()
                .includes(searchText) ||
            employee.personal_email
                ?.toLowerCase()
                .includes(searchText)
        );
    });

    if (loading) {
        return (
            <div className="employees-page">
                <div className="employees-header">
                    <div>
                        <h1>Employees</h1>
                        <p>Manage employees in your organization.</p>
                    </div>
                </div>

                <div className="employees-loading">
                    Loading employees...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="employees-page">
                <div className="employees-header">
                    <div>
                        <h1>Employees</h1>
                        <p>Manage employees in your organization.</p>
                    </div>
                </div>

                <div className="employees-error">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="employees-page">

            <div className="employees-header">
                <div>
                    <h1>Employees</h1>
                    <p>
                        Manage employees in your organization.
                    </p>
                </div>

                <button className="add-employee-button">
                    + Add Employee
                </button>
            </div>

            <div className="employees-toolbar">

                <div className="employee-search">
                    <span>⌕</span>

                    <input
                        type="text"
                        placeholder="Search by name, ID or email..."
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                    />
                </div>

                <div className="employee-count">
                    {filteredEmployees.length} employee
                    {filteredEmployees.length !== 1 ? 's' : ''}
                </div>

            </div>

            <div className="employee-list">

                {filteredEmployees.length === 0 ? (
                    <div className="empty-state">
                        <h3>No employees found</h3>
                        <p>
                            Try changing your search.
                        </p>
                    </div>
                ) : (
                    filteredEmployees.map((employee) => {

                        const initials =
                            `${employee.first_name?.[0] || ''}${employee.last_name?.[0] || ''}`
                                .toUpperCase();

                        return (
                            <div
                                className="employee-card"
                                key={employee.employee_id}
                            >

                                <div className="employee-main">

                                    <div className="employee-avatar">
                                        {initials}
                                    </div>

                                    <div className="employee-info">

                                        <div className="employee-name-row">
                                            <h3>
                                                {employee.first_name}{' '}
                                                {employee.last_name}
                                            </h3>

                                            <span
                                                className={`status-badge ${
                                                    employee.status === 'Active'
                                                        ? 'status-active'
                                                        : 'status-pending'
                                                }`}
                                            >
                                                {employee.status}
                                            </span>
                                        </div>

                                        <div className="employee-meta">
                                            <span>
                                                {employee.employee_id}
                                            </span>

                                            <span>•</span>

                                            <span>
                                                {employee.role}
                                            </span>
                                        </div>

                                        <div className="employee-contact">
                                            <span>
                                                {employee.personal_email}
                                            </span>

                                            {employee.phone && (
                                                <>
                                                    <span>•</span>
                                                    <span>
                                                        {employee.phone}
                                                    </span>
                                                </>
                                            )}
                                        </div>

                                    </div>

                                </div>

                                <div className="employee-actions">

                                    <button
                                        type="button"
                                        className="secondary-action"
                                        onClick={() => handleViewEmployee(employee.employee_id)}
                                    >
                                        View
                                    </button>
                                

                                    <button
                                        type="button"
                                        className="secondary-action"
                                          onClick={() => handleEditEmployee(employee.employee_id)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="more-action"
                                    >
                                        ⋮
                                    </button>

                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* View Employee Modal */}
            {showViewModal && (
                <div className="modal-overlay">
                    <div className="employee-modal">

                        <div className="modal-header">
                            <div>
                                <h2>Employee Details</h2>
                                <p>Employee information</p>
                            </div>

                            <button
                                type="button"
                                className="modal-close"
                                onClick={() => {
                                    setShowViewModal(false);
                                    setSelectedEmployee(null);
                                }}
                            >
                                ×
                            </button>
                        </div>

                        {viewLoading && (
                            <div className="employees-loading">
                                Loading employee...
                            </div>
                        )}

                        {viewError && (
                            <div className="form-error">
                                {viewError}
                            </div>
                        )}

                        {selectedEmployee && !viewLoading && (
                            <div className="employee-details">

                                <div className="employee-details-header">
                                    <div className="employee-avatar large">
                                        {selectedEmployee.first_name?.[0]}
                                        {selectedEmployee.last_name?.[0]}
                                    </div>

                                    <div>
                                        <h2>
                                            {selectedEmployee.first_name}{' '}
                                            {selectedEmployee.last_name}
                                        </h2>

                                        <p>
                                            {selectedEmployee.employee_id}
                                        </p>
                                    </div>
                                </div>

                                <div className="details-grid">

                                    <div>
                                        <span>Personal Email</span>
                                        <strong>
                                            {selectedEmployee.personal_email || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Phone</span>
                                        <strong>
                                            {selectedEmployee.phone || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Date of Birth</span>
                                        <strong>
                                            {selectedEmployee.date_of_birth || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Gender</span>
                                        <strong>
                                            {selectedEmployee.gender || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Department</span>
                                        <strong>
                                            {selectedEmployee.department_id || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Designation</span>
                                        <strong>
                                            {selectedEmployee.designation_id || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Employment Type</span>
                                        <strong>
                                            {selectedEmployee.employment_type_id || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Team</span>
                                        <strong>
                                            {selectedEmployee.team_id || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Role</span>
                                        <strong>
                                            {selectedEmployee.role || '-'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Status</span>
                                        <strong>
                                            {selectedEmployee.status || '-'}
                                        </strong>
                                    </div>

                                </div>
                            </div>
                        )}

                    </div>
                </div>
            )}
        
{showEditModal && (
    <div className="modal-overlay">
        <div className="employee-modal edit-modal">

            <div className="modal-header">
                <div>
                    <h2>Edit Employee</h2>
                    <p>
                        Update employee information
                    </p>
                </div>

                <button
                    type="button"
                    className="modal-close"
                    onClick={() => {
                        setShowEditModal(false);
                        setSelectedEmployee(null);
                        setEditError('');
                    }}
                >
                    ×
                </button>
            </div>

            {editLoading && !selectedEmployee ? (
                <div className="employees-loading">
                    Loading employee...
                </div>
            ) : (
                <form
                    className="edit-form"
                    onSubmit={handleUpdateEmployee}
                >

                    {editError && (
                        <div className="form-error">
                            {editError}
                        </div>
                    )}

                    <div className="edit-form-grid">

                        <div className="edit-field">
                            <label>First Name</label>
                            <input
                                type="text"
                                name="first_name"
                                value={editForm.first_name || ''}
                                onChange={handleEditChange}
                                required
                            />
                        </div>

                        <div className="edit-field">
                            <label>Last Name</label>
                            <input
                                type="text"
                                name="last_name"
                                value={editForm.last_name || ''}
                                onChange={handleEditChange}
                                required
                            />
                        </div>

                        <div className="edit-field">
                            <label>Personal Email</label>
                            <input
                                type="email"
                                name="personal_email"
                                value={editForm.personal_email || ''}
                                onChange={handleEditChange}
                                required
                            />
                        </div>

                        <div className="edit-field">
                            <label>Phone</label>
                            <input
                                type="text"
                                name="phone"
                                value={editForm.phone || ''}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div className="edit-field">
                            <label>Department ID</label>
                            <input
                                type="text"
                                name="department_id"
                                value={editForm.department_id || ''}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div className="edit-field">
                            <label>Designation ID</label>
                            <input
                                type="number"
                                name="designation_id"
                                value={editForm.designation_id || ''}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div className="edit-field">
                            <label>Employment Type ID</label>
                            <input
                                type="number"
                                name="employment_type_id"
                                value={editForm.employment_type_id || ''}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div className="edit-field">
                            <label>Team ID</label>
                            <input
                                type="text"
                                name="team_id"
                                value={editForm.team_id || ''}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div className="edit-field">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                name="date_of_birth"
                                value={editForm.date_of_birth || ''}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div className="edit-field">
                            <label>Gender</label>
                            <input
                                type="text"
                                name="gender"
                                value={editForm.gender || ''}
                                onChange={handleEditChange}
                            />
                        </div>

                    </div>

                    <div className="edit-actions">

                        <button
                            type="button"
                            className="secondary-action"
                            onClick={() => {
                                setShowEditModal(false);
                                setSelectedEmployee(null);
                                setEditError('');
                            }}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-action"
                            disabled={editLoading}
                        >
                            {editLoading
                                ? 'Saving...'
                                : 'Save Changes'}
                        </button>

                    </div>

                </form>
            )}
        </div>
    </div>
)}
        </div>
    );
}

export default HREmployees;