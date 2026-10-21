import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, allowedRoles }) {
    const token = sessionStorage.getItem('access_token');
    const role = sessionStorage.getItem('role');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (
        allowedRoles &&
        !allowedRoles.includes(role)
    ) {
        if (role === 'HR') {
            return <Navigate to="/hr/dashboard" replace />;
        }

        if (role === 'Employee') {
            return <Navigate to="/employee/dashboard" replace />;
        }

        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;