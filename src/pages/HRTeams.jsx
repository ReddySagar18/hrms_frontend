
import { useEffect, useState } from 'react';
import {
    getTeams,
    createTeam,
    updateTeam,
} from '../services/teamService';
import './HRTeams.css';

function HRTeams() {
    const [teams, setTeams] = useState([]);
    const [search, setSearch] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showModal, setShowModal] = useState(false);
    const [editingTeam, setEditingTeam] = useState(null);

    const [formData, setFormData] = useState({
        team_name: '',
        status: 'Active',
    });

    async function loadTeams() {
        try {
            setLoading(true);
            setError('');

            const data = await getTeams();
            setTeams(data);
        } catch (err) {
            setError(err.message || 'Failed to load teams');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadTeams();
    }, []);

    function openAddModal() {
        setEditingTeam(null);

        setFormData({
            team_name: '',
            status: 'Active',
        });

        setError('');
        setShowModal(true);
    }

    function openEditModal(team) {
        setEditingTeam(team);

        setFormData({
            team_name: team.team_name || '',
            status: team.status || 'Active',
        });

        setError('');
        setShowModal(true);
    }

    function closeModal() {
        setShowModal(false);
        setEditingTeam(null);

        setFormData({
            team_name: '',
            status: 'Active',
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

        if (!formData.team_name.trim()) {
            setError('Team name is required');
            return;
        }

        try {
            setError('');

            if (editingTeam) {
                await updateTeam(
                    editingTeam.team_id,
                    {
                        team_name: formData.team_name.trim(),
                        status: formData.status,
                    }
                );
            } else {
                let nextNumber = 1;

                teams.forEach((team) => {
                    const match = team.team_id?.match(/^T(\d+)$/i);

                    if (match) {
                        const number = Number(match[1], 10);

                        if (number >= nextNumber) {
                            nextNumber = number + 1;
                        }
                    }
                });

                const teamId = `T${String(nextNumber).padStart(3, '0')}`;

                await createTeam({
                    team_id: teamId,
                    team_name: formData.team_name.trim(),
                    status: formData.status,
                });
            }

            closeModal();
            await loadTeams();

        } catch (err) {
            setError(err.message || 'Failed to save team');
        }
    }

    const filteredTeams = teams.filter((team) =>
        team.team_name
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="hr-teams-page">

            <div className="page-header">
                <div>
                    <h1>Teams</h1>
                    <p>Manage organization teams.</p>
                </div>

                <button
                    type="button"
                    className="primary-button"
                    onClick={openAddModal}
                >
                    Add Team
                </button>
            </div>

            <div className="page-toolbar">
                <input
                    type="text"
                    placeholder="Search teams..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {loading ? (
                <p>Loading teams...</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Team ID</th>
                                <th>Team Name</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredTeams.length === 0 ? (
                                <tr>
                                    <td colSpan="4">
                                        No teams found.
                                    </td>
                                </tr>
                            ) : (
                                filteredTeams.map((team) => (
                                    <tr key={team.team_id}>
                                        <td>{team.team_id}</td>

                                        <td>{team.team_name}</td>

                                        <td>
                                            <span
                                                className={`status-badge ${
                                                    team.status?.toLowerCase()
                                                }`}
                                            >
                                                {team.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                className="secondary-button"
                                                onClick={() =>
                                                    openEditModal(team)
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
                                {editingTeam
                                    ? 'Edit Team'
                                    : 'Add Team'}
                            </h2>

                            <button
                                type="button"
                                className="close-button"
                                onClick={closeModal}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label>
                                    Team Name
                                </label>

                                <input
                                    type="text"
                                    name="team_name"
                                    value={formData.team_name}
                                    onChange={handleChange}
                                    placeholder="Enter team name"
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
                                    className="secondary-button"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-button"
                                >
                                    {editingTeam
                                        ? 'Update Team'
                                        : 'Add Team'}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}

export default HRTeams;
