
import { useEffect, useState } from 'react';
import {
    getProjects,
    createProject,
    updateProject,
    archiveProject,
} from '../services/projectService';
import './HRProjects.css';

function HRProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [search, setSearch] = useState('');

    const [formData, setFormData] = useState({
        project_id: '',
        project_name: '',
        project_description: '',
        status: 'Active',
    });

    // Fetch all projects from the backend.
    async function loadProjects() {
        try {
            setLoading(true);
            setError('');

            const data = await getProjects();
            setProjects(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || 'Failed to load projects.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadProjects();
    }, []);

    // Update form fields.
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    // Open the form for creating a project.
    function openCreateForm() {
        setEditingProject(null);

        setFormData({
            project_id: '',
            project_name: '',
            project_description: '',
            status: 'Active',
        });

        setError('');
        setSuccess('');
        setShowForm(true);
    }

    // Open the form with existing project details.
    function openEditForm(project) {
        setEditingProject(project);

        setFormData({
            project_id: project.project_id,
            project_name: project.project_name,
            project_description: project.project_description,
            status: project.status,
        });

        setError('');
        setSuccess('');
        setShowForm(true);
    }

    // Close the form.
    function closeForm() {
        setShowForm(false);
        setEditingProject(null);
        setError('');
    }

    // Create or update a project.
    async function handleSubmit(event) {
        event.preventDefault();

        const projectName = formData.project_name.trim();
        const projectDescription = formData.project_description.trim();
        const projectId = formData.project_id.trim();

        if (!projectName || !projectDescription || (!editingProject && !projectId)) {
            setError('Please fill in all required fields.');
            return;
        }

        const payload = {
            project_name: projectName,
            project_description: projectDescription,
            status: formData.status,
        };

        try {
            setError('');
            setSuccess('');

            if (editingProject) {
                await updateProject(editingProject.project_id, payload);
                setSuccess('Project updated successfully.');
            } else {
                await createProject({
                    project_id: projectId,
                    ...payload,
                });
                setSuccess('Project created successfully.');
            }

            setShowForm(false);
            setEditingProject(null);

            await loadProjects();
        } catch (err) {
            setError(err.message || 'Unable to save project.');
        }
    }

    // Archive a project.
    async function handleArchive(projectId) {
        const confirmed = window.confirm(
            `Are you sure you want to archive project ${projectId}?`
        );

        if (!confirmed) return;

        try {
            setError('');
            setSuccess('');

            await archiveProject(projectId);

            setSuccess('Project archived successfully.');
            await loadProjects();
        } catch (err) {
            setError(err.message || 'Unable to archive project.');
        }
    }

    // Filter projects using the search input.
    const filteredProjects = projects.filter((project) => {
        const searchValue = search.toLowerCase();

        return (
            project.project_id?.toLowerCase().includes(searchValue) ||
            project.project_name?.toLowerCase().includes(searchValue) ||
            project.status?.toLowerCase().includes(searchValue)
        );
    });

    return (
        <div className="hr-projects">
            <div className="projects-header">
                <div>
                    <h1>Projects</h1>
                    <p>Manage and track company projects.</p>
                </div>

                <button
                    className="project-primary-btn"
                    onClick={openCreateForm}
                >
                    + Add Project
                </button>
            </div>

            {error && (
                <div className="project-message error-message">
                    {error}
                </div>
            )}

            {success && (
                <div className="project-message success-message">
                    {success}
                </div>
            )}

            {showForm && (
                <div className="project-form-card">
                    <h2>
                        {editingProject ? 'Edit Project' : 'Create Project'}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        {!editingProject && (
                            <div className="project-form-group">
                                <label>Project ID</label>
                                <input
                                    type="text"
                                    name="project_id"
                                    value={formData.project_id}
                                    onChange={handleChange}
                                    placeholder="Example: P001"
                                    required
                                />
                            </div>
                        )}

                        <div className="project-form-group">
                            <label>Project Name</label>
                            <input
                                type="text"
                                name="project_name"
                                value={formData.project_name}
                                onChange={handleChange}
                                placeholder="Enter project name"
                                required
                            />
                        </div>

                        <div className="project-form-group">
                            <label>Description</label>
                            <textarea
                                name="project_description"
                                value={formData.project_description}
                                onChange={handleChange}
                                placeholder="Enter project description"
                                rows="4"
                                required
                            />
                        </div>

                        <div className="project-form-group">
                            <label>Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                        <div className="project-form-actions">
                            <button type="submit" className="project-primary-btn">
                                {editingProject ? 'Save Changes' : 'Create Project'}
                            </button>

                            <button
                                type="button"
                                className="project-secondary-btn"
                                onClick={closeForm}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="projects-toolbar">
                <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by ID, name or status..."
                />

                <span>
                    {filteredProjects.length} project(s)
                </span>
            </div>

            <div className="projects-table-container">
                {loading ? (
                    <p className="projects-empty">Loading projects...</p>
                ) : filteredProjects.length === 0 ? (
                    <p className="projects-empty">No projects found.</p>
                ) : (
                    <table className="projects-table">
                        <thead>
                            <tr>
                                <th>Project ID</th>
                                <th>Project Name</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProjects.map((project) => (
                                <tr key={project.project_id}>
                                    <td>{project.project_id}</td>
                                    <td>{project.project_name}</td>
                                    <td>{project.project_description}</td>
                                    <td>
                                        <span
                                            className={`project-status ${project.status?.toLowerCase()}`}
                                        >
                                            {project.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="project-row-actions">
                                            <button
                                                className="project-edit-btn"
                                                onClick={() => openEditForm(project)}
                                            >
                                                Edit
                                            </button>

                                            {project.status !== 'Archived' && (
                                                <button
                                                    className="project-archive-btn"
                                                    onClick={() =>
                                                        handleArchive(project.project_id)
                                                    }
                                                >
                                                    Archive
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default HRProjects;
