import { useEffect, useState } from 'react';
import {
    createEmployee,
    getEmployees,
} from '../services/employeeService';
import './HREmployees.css';

function HREmployees() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    const [showAddModal, setShowAddModal] = useState(false);
    const [creating, setCreating] = useState(false);
    const [createError, setCreateError] = useState('');

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        personal_email: '',
        phone: '',
        department_id: '',
        designation_id: '',
        employment_type_id: '',
        team_id: '',
        date_of_birth: '',
        gender: '',
    });

    async function loadEmployees() {
        try {
            setLoading(true);

            const data = await getEmployees();

            setEmployees(data);
            setError('');
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadEmployees();
    }, []);

    function handleInputChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function openAddModal() {
        setCreateError('');

        setFormData({
            first_name: '',
            last_name: '',
            personal_email: '',
            phone: '',
            department_id: '',
            designation_id: '',
            employment_type_id: '',
            team_id: '',
            date_of_birth: '',
            gender: '',
        });

        setShowAddModal(true);
    }

    function closeAddModal() {
        if (creating) {
            return;
        }

        setShowAddModal(false);
        setCreateError('');
    }

    async function handleCreateEmployee(event) {
        event.preventDefault();

        setCreateError('');
        setCreating(true);

        try {
            const data = {
                first_name: formData.first_name,
                last_name: formData.last_name,
                personal_email: formData.personal_email,
                phone: formData.phone || null,
                department_id: formData.department_id || null,
                designation_id: formData.designation_id
                    ? Number(formData.designation_id)
                    : null,
                employment_type_id: formData.employment_type_id
                    ? Number(formData.employment_type_id)
                    : null,
                team_id: formData.team_id || null,
                date_of_birth: formData.date_of_birth || null,
                gender: formData.gender || null,
            };

            await createEmployee(data);

            setShowAddModal(false);

            await loadEmployees();

        } catch (error) {
            setCreateError(error.message);
        } finally {
            setCreating(false);
        }
    }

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

                <button
                    type="button"
                    className="add-employee-button"
                    onClick={openAddModal}
                >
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
                                    >
                                        View
                                    </button>

                                    <button
                                        type="button"
                                        className="secondary-action"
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

            {showAddModal && (
                <div className="modal-overlay">

                    <div className="employee-modal">

                        <div className="modal-header">
                            <div>
                                <h2>Add Employee</h2>
                                <p>
                                    Create a new employee record.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="modal-close"
                                onClick={closeAddModal}
                                disabled={creating}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleCreateEmployee}>

                            <div className="form-grid">

                                <div className="form-field">
                                    <label>First Name *</label>
                                    <input
                                        type="text"
                                        name="first_name"
                                        value={formData.first_name}
                                        onChange={handleInputChange}
                                        required
                                        minLength={2}
                                        maxLength={50}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Last Name *</label>
                                    <input
                                        type="text"
                                        name="last_name"
                                        value={formData.last_name}
                                        onChange={handleInputChange}
                                        required
                                        minLength={2}
                                        maxLength={50}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Personal Email *</label>
                                    <input
                                        type="email"
                                        name="personal_email"
                                        value={formData.personal_email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Phone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        minLength={10}
                                        maxLength={15}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Date of Birth</label>
                                    <input
                                        type="date"
                                        name="date_of_birth"
                                        value={formData.date_of_birth}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Gender</label>
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">
                                            Select gender
                                        </option>
                                        <option value="Male">
                                            Male
                                        </option>
                                        <option value="Female">
                                            Female
                                        </option>
                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>
                                </div>

                            </div>

                            <div className="form-section-note">
                                Department, Designation, Employment Type
                                and Team will be connected to their
                                respective modules later.
                            </div>

                            {createError && (
                                <div className="form-error">
                                    {createError}
                                </div>
                            )}

                            <div className="modal-actions">

                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={closeAddModal}
                                    disabled={creating}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="create-button"
                                    disabled={creating}
                                >
                                    {creating
                                        ? 'Creating...'
                                        : 'Create Employee'}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
}

export default HREmployees;