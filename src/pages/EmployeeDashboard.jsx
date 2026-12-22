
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

            {/* Header */}
            <div className="dashboard-header">
                <div>
                    <h1>Employee Dashboard</h1>
                    <p>Welcome back. Here's your workspace overview.</p>
                </div>
            </div>

            {/* Employee Information */}
            <section className="dashboard-section">

                <div className="section-header">
                    <h2>My Information</h2>
                </div>

                <div className="employee-info-grid">

                    <div className="info-item">
                        <span>Employee ID</span>
                        <strong>EMP000001</strong>
                    </div>

                    <div className="info-item">
                        <span>Name</span>
                        <strong>Sagar Reddy</strong>
                    </div>

                    <div className="info-item">
                        <span>Department</span>
                        <strong>Engineering</strong>
                    </div>

                    <div className="info-item">
                        <span>Designation</span>
                        <strong>Backend Developer</strong>
                    </div>

                    <div className="info-item">
                        <span>Employment Type</span>
                        <strong>Full Time</strong>
                    </div>

                    <div className="info-item">
                        <span>Team</span>
                        <strong>Backend Team</strong>
                    </div>

                </div>

            </section>

            {/* Overview Cards */}
            <div className="employee-overview-grid">

                <div className="employee-overview-card">
                    <p>My Team</p>
                    <h2>Backend Team</h2>
                    <span>6 Members</span>
                </div>

                <div className="employee-overview-card">
                    <p>My Projects</p>
                    <h2>3</h2>
                    <span>Active Projects</span>
                </div>

                <div className="employee-overview-card">
                    <p>My Assets</p>
                    <h2>2</h2>
                    <span>Assigned Assets</span>
                </div>

            </div>

            {/* Recent Activity */}
            <section className="dashboard-section">

                <div className="section-header">
                    <h2>Recent Activity</h2>
                </div>

                <div className="activity-list">

                    <div className="activity-item">
                        <div>
                            <strong>Project assigned</strong>
                            <p>You were assigned to a new project.</p>
                        </div>

                        <span>Today</span>
                    </div>

                    <div className="activity-item">
                        <div>
                            <strong>Asset assigned</strong>
                            <p>A laptop was assigned to your account.</p>
                        </div>

                        <span>Yesterday</span>
                    </div>

                    <div className="activity-item">
                        <div>
                            <strong>Profile updated</strong>
                            <p>Your employee information was updated.</p>
                        </div>

                        <span>3 days ago</span>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default EmployeeDashboard;
