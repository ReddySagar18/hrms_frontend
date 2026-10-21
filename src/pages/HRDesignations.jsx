import { useEffect, useState } from 'react';
import {
    getDesignations,
    createDesignation,
    updateDesignation,
} from '../services/designationService';
import './HRDesignations.css';

function HRDesignations() {
    const [designations, setDesignations] = useState([]);
    const [search, setSearch] = useState('');

    const [showModal, setShowModal] = useState(false);
    const [editingDesignation, setEditingDesignation] = useState(null);

    const [formData, setFormData] = useState({
        designation_name: '',
        designation_status: 'Active',
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function loadDesignations() {
        try {
            setLoading(true);
            setError('');

            const data = await getDesignations();
            setDesignations(data);
        } catch (err) {
            setError(err.message || 'Failed to load designations');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadDesignations();
    }, []);

    function openAddModal() {
        setEditingDesignation(null);

        setFormData({
            designation_name: '',
            designation_status: 'Active',
        });

        setError('');
        setShowModal(true);
    }

    function openEditModal(designation) {
        setEditingDesignation(designation);

        setFormData({
            designation_name: designation.designation_name,
            designation_status: designation.designation_status,
        });

        setError('');
        setShowModal(true);
    }

    function closeModal() {
        setShowModal(false);
        setEditingDesignation(null);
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

        if (!formData.designation_name.trim()) {
            setError('Designation name is required');
            return;
        }

        try {
            setError('');

            if (editingDesignation) {
                await updateDesignation(
                    editingDesignation.id,
                    {
                        designation_name: formData.designation_name.trim(),
                        designation_status: formData.designation_status,
                    }
                );
            } else {
                await createDesignation({
                    designation_name: formData.designation_name.trim(),
                    designation_status: formData.designation_status,
                });
            }

            closeModal();
            await loadDesignations();

        } catch (err) {
            setError(err.message || 'Failed to save designation');
        }
    }

    const filteredDesignations = designations.filter((designation) =>
        designation.designation_name
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="designations-page">

            <div className="page-header">
                <div>
                    <h1>Designations</h1>
                    <p>Manage employee designations</p>
                </div>

                <button
                    className="add-button"
                    onClick={openAddModal}
                >
                    Add Designation
                </button>
            </div>

            <div className="search-section">
                <input
                    type="text"
                    placeholder="Search designation..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            {error && !showModal && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="loading">
                    Loading designations...
                </div>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Designation</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredDesignations.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="empty-state">
                                        No designations found
                                    </td>
                                </tr>
                            ) : (
                                filteredDesignations.map((designation) => (
                                    <tr key={designation.id}>
                                        <td>
                                            {designation.designation_name}
                                        </td>

                                        <td>
                                            <span
                                                className={`status-badge ${
                                                    designation.designation_status
                                                        ?.toLowerCase() === 'active'
                                                        ? 'active'
                                                        : 'inactive'
                                                }`}
                                            >
                                                {designation.designation_status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="edit-button"
                                                onClick={() =>
                                                    openEditModal(designation)
                                                }
                                            >
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal">

                        <div className="modal-header">
                            <h2>
                                {editingDesignation
                                    ? 'Edit Designation'
                                    : 'Add Designation'}
                            </h2>

                            <button
                                className="close-button"
                                onClick={closeModal}
                            >
                                ×
                            </button>
                        </div>

                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label>
                                    Designation Name
                                </label>

                                <input
                                    type="text"
                                    name="designation_name"
                                    value={formData.designation_name}
                                    onChange={handleChange}
                                    placeholder="Enter designation name"
                                />
                            </div>

                            <div className="form-group">
                                <label>
                                    Status
                                </label>

                                <select
                                    name="designation_status"
                                    value={formData.designation_status}
                                    onChange={handleChange}
                                >
                                    <option value="Active">
                                        Active
                                    </option>

                                    <option value="Inactive">
                                        Inactive
                                    </option>
                                </select>
                            </div>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-button"
                                >
                                    {editingDesignation
                                        ? 'Update'
                                        : 'Save'}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default HRDesignations;