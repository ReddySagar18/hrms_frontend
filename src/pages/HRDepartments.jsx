
import { useEffect, useState } from 'react';
import {
    getDepartments,
    createDepartment,
    updateDepartment,
} from '../services/departmentService';
import './HRDepartments.css';

function HRDepartments() {
    const [departments, setDepartments] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showModal, setShowModal] = useState(false);
    const [editingDepartment, setEditingDepartment] = useState(null);

    const [formData, setFormData] = useState({
        department_name: '',
        status: 'active',
    });

    useEffect(() => {
        loadDepartments();
    }, []);

    async function loadDepartments() {
        try {
            setLoading(true);
            setError('');

            const data = await getDepartments();
            setDepartments(data);
        } catch (err) {
            setError(err.message || 'Failed to load departments');
        } finally {
            setLoading(false);
        }
    }

    function openAddModal() {
        setEditingDepartment(null);
        setFormData({
            department_name: '',
            status: 'active',
        });
        setShowModal(true);
    }

    function openEditModal(department) {
        setEditingDepartment(department);

        setFormData({
            department_name: department.department_name || '',
            status: department.status || 'active',
        });

        setShowModal(true);
    }

    function closeModal() {
        setShowModal(false);
        setEditingDepartment(null);
        setFormData({
            department_name: '',
            status: 'active',
        });
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }
    
async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.department_name.trim()) {
        return;
    }

    try {
        setError('');

        if (editingDepartment) {
            await updateDepartment(
                editingDepartment.department_id,
                {
                    department_name: formData.department_name,
                    status: formData.status,
                }
            );
        } else {
            let nextNumber = 1;

            departments.forEach((department) => {
                const match = department.department_id?.match(/^dep(\d+)$/i);

                if (match) {
                    const number = Number(match[1]);

                    if (number >= nextNumber) {
                        nextNumber = number + 1;
                    }
                }
            });

            const departmentId = `dep${String(nextNumber).padStart(3, '0')}`;

            await createDepartment({
                department_id: departmentId,
                department_name: formData.department_name.trim(),
                status: formData.status,
            });
        }

        closeModal();
        await loadDepartments();

    } catch (err) {
        setError(err.message || 'Failed to save department');
    }
}

    const filteredDepartments = departments.filter((department) =>
        department.department_name
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="departments-page">

            <div className="departments-header">
                <div>
                    <h1>Departments</h1>
                    <p>Manage departments in the organization</p>
                </div>

                <button
                    className="add-department-btn"
                    onClick={openAddModal}
                >
                    + Add Department
                </button>
            </div>

            <div className="departments-toolbar">
                <input
                    type="text"
                    placeholder="Search departments..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            {error && (
                <div className="department-error">
                    {error}
                </div>
            )}

            <div className="departments-table-wrapper">
                {loading ? (
                    <div className="department-message">
                        Loading departments...
                    </div>
                ) : filteredDepartments.length === 0 ? (
                    <div className="department-message">
                        No departments found.
                    </div>
                ) : (
                    <table className="departments-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Department Name</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredDepartments.map((department) => (
                                <tr key={department.department_id}>
                                    <td className="department-id">
                                        {department.department_id}
                                    </td>

                                    <td className="department-name">
                                        {department.department_name}
                                    </td>

                                    <td>
                                        <span
                                            className={`status-badge ${
                                                department.status?.toLowerCase() === 'active'
                                                    ? 'status-active'
                                                    : 'status-inactive'
                                            }`}
                                        >
                                            {department.status}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="edit-btn"
                                            onClick={() =>
                                                openEditModal(department)
                                            }
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="department-modal">

                        <div className="modal-header">
                            <h2>
                                {editingDepartment
                                    ? 'Edit Department'
                                    : 'Add Department'}
                            </h2>

                            <button
                                className="close-modal-btn"
                                onClick={closeModal}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label>
                                    Department Name
                                </label>

                                <input
                                    type="text"
                                    name="department_name"
                                    value={formData.department_name}
                                    onChange={handleChange}
                                    placeholder="Enter department name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option value="active">
                                        Active
                                    </option>

                                    <option value="inactive">
                                        Inactive
                                    </option>
                                </select>
                            </div>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-btn"
                                >
                                    {editingDepartment
                                        ? 'Save Changes'
                                        : 'Add Department'}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default HRDepartments;
