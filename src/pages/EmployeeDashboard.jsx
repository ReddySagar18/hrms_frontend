
function EmployeeDashboard() {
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
