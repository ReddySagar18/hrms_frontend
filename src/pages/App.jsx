import { Navigate, Route, Routes } from 'react-router-dom';

import Login from './login.jsx';
import ActivateAccount from './ActivateAccount.jsx';
import ForgotPassword from './ForgotPassword.jsx';

import HRDashboard from './HRDashboard.jsx';
import EmployeeDashboard from './EmployeeDashboard.jsx';

import Layout from '../components/Layout.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import HREmployees from './HREmployees.jsx';
import HRDepartments from './HRDepartments.jsx';
import HRDesignations from './HRDesignations.jsx';
import HRTeams from './HRTeams.jsx';
import HRAssets from './HRAssets';
import HRProjects from './HRProjects.jsx';

function App() {
    return (
        <Routes>

            {/* Public pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/activate" element={<ActivateAccount />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />


            {/* HR application */}
            <Route
                path="/hr"
                element={
                    <ProtectedRoute allowedRoles={['HR']}>
                        <Layout role="HR" />
                    </ProtectedRoute>
                }
            >
                <Route
                    path="dashboard"
                    element={<HRDashboard />}
                />

                <Route
                    path="employees"
                    element={<HREmployees />}
                />

                <Route path="departments" element={<HRDepartments />} />

                <Route
                    path="teams"
                    element={<HRTeams />}
                />

                <Route
                    path="projects"
                    element={<HRProjects />}
                />

                <Route
                    path="assets"
                    element={<HRAssets />}
                />
            
            <Route path="designations"
             element={<HRDesignations />} />
            </Route>

            {/* Employee application */}
            <Route
                path="/employee"
                element={
                    <ProtectedRoute allowedRoles={['Employee']}>
                        <Layout role="Employee" />
                    </ProtectedRoute>
                }
            >
                <Route
                    path="dashboard"
                    element={<EmployeeDashboard />}
                />

                <Route
                    path="profile"
                    element={<h1>My Profile</h1>}
                />

                <Route
                    path="team"
                    element={<h1>My Team</h1>}
                />

                <Route
                    path="projects"
                    element={<h1>My Projects</h1>}
                />

                <Route
                    path="assets"
                    element={<h1>My Assets</h1>}
                />
            </Route>


            {/* Default route */}
            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />

        </Routes>
    );
}

export default App;

