import { useEffect, useState } from 'react';
import { getMyProfile } from '../services/employeeService';
import { getEmployeeProjects } from '../services/projectService';
import { getEmployeeAssets } from '../services/assetService';

function EmployeeDashboard() {
    const employeeId = sessionStorage.getItem('employee_id');
    const [profile, setProfile] = useState(null);
    const [projects, setProjects] = useState([]);
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        async function loadDashboard() {
            setLoading(true);
            setError('');
            try {
                const [profileData, projectData, assetData] = await Promise.all([
                    getMyProfile(),
                    getEmployeeProjects(employeeId),
                    getEmployeeAssets(employeeId),
                ]);
                if (active) {
                    setProfile(profileData);
                    setProjects(Array.isArray(projectData) ? projectData : projectData?.projects ?? []);
                    setAssets(Array.isArray(assetData) ? assetData : assetData?.assets ?? []);
                }
            } catch (err) {
                if (active) setError(err.message || 'Unable to load your dashboard.');
            } finally {
                if (active) setLoading(false);
            }
        }
        if (employeeId) loadDashboard();
        else { setError('Employee session details are missing. Please sign in again.'); setLoading(false); }
        return () => { active = false; };
    }, [employeeId]);

    if (loading) return <div className="dashboard-page"><h1>Employee Dashboard</h1><p>Loading your information…</p></div>;
    if (error) return <div className="dashboard-page"><h1>Employee Dashboard</h1><p role="alert">{error}</p></div>;

    const display = (value) => value ?? '—';
    const fullName = [profile?.first_name, profile?.last_name].filter(Boolean).join(' ');

    return (
        <div className="dashboard-page">
            <div className="dashboard-header">
                <div><h1>Employee Dashboard</h1><p>Welcome back{fullName ? `, ${fullName}` : ''}. Here's your workspace overview.</p></div>
            </div>
            <section className="dashboard-section">
                <div className="section-header"><h2>My Information</h2></div>
                <div className="employee-info-grid">
                    <div className="info-item"><span>Employee ID</span><strong>{display(profile?.employee_id)}</strong></div>
                    <div className="info-item"><span>Name</span><strong>{display(fullName || profile?.name)}</strong></div>
                    <div className="info-item"><span>Department</span><strong>{display(profile?.department?.name || profile?.department_name || profile?.department_id)}</strong></div>
                    <div className="info-item"><span>Designation</span><strong>{display(profile?.designation?.name || profile?.designation_name || profile?.designation_id)}</strong></div>
                    <div className="info-item"><span>Employment Type</span><strong>{display(profile?.employment_type?.name || profile?.employment_type_name || profile?.employment_type_id)}</strong></div>
                    <div className="info-item"><span>Team</span><strong>{display(profile?.team?.team_name || profile?.team?.name || profile?.team_name || profile?.team_id)}</strong></div>
                </div>
            </section>
            <div className="employee-overview-grid">
                <div className="employee-overview-card"><p>My Team</p><h2>{display(profile?.team?.team_name || profile?.team?.name || profile?.team_name || profile?.team_id)}</h2><span>Team details from your profile</span></div>
                <div className="employee-overview-card"><p>My Projects</p><h2>{projects.length}</h2><span>Assigned projects</span></div>
                <div className="employee-overview-card"><p>My Assets</p><h2>{assets.length}</h2><span>Assigned assets</span></div>
            </div>
            <section className="dashboard-section">
                <div className="section-header"><h2>My Projects</h2></div>
                {projects.length ? <ul>{projects.map((project, index) => <li key={project.project_id || project.id || index}>{project.project_name || project.name || project.project_id || 'Project'}{project.status ? ` — ${project.status}` : ''}</li>)}</ul> : <p>You are not currently assigned to any projects.</p>}
            </section>
            <section className="dashboard-section">
                <div className="section-header"><h2>My Assets</h2></div>
                {assets.length ? <ul>{assets.map((asset, index) => <li key={asset.asset_id || asset.id || index}>{asset.asset_name || asset.name || asset.asset_id || 'Asset'}{asset.status ? ` — ${asset.status}` : ''}</li>)}</ul> : <p>No assets are currently assigned to you.</p>}
            </section>
        </div>
    );
}

export default EmployeeDashboard;
