import { Navigate, Route, Routes } from 'react-router-dom';

import Login from './login.jsx';
import Activate from './Activate.jsx';
import { MyProfile, MyTeam, MyProjects, MyAssets } from './EmployeePages.jsx';
import ForgotPassword from './ForgotPassword.jsx';

import HRDashboard from './HRDashboard.jsx';
import EmployeeDashboard from './EmployeeDashboard.jsx';

import Layout from '../components/Layout.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import { logout } from '../services/auth';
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
            <Route path="/activate" element={<Activate />} />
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
                    element={<MyProfile />}
                />

                <Route
                    path="team"
                    element={<MyTeam />}
                />

                <Route
                    path="projects"
                    element={<MyProjects />}
                />

                <Route
                    path="assets"
                    element={<MyAssets />}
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

