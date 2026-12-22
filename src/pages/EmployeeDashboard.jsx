import { MyProfile, MyProjects, MyAssets } from './EmployeePages';

function EmployeeDashboard() {
    return (
        <div className="dashboard-page">
            <div className="dashboard-header"><h1>Employee Dashboard</h1></div>
            <MyProfile />
            <MyProjects />
            <MyAssets />
        </div>
    );
}

export default EmployeeDashboard;
