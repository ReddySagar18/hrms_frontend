import { Link } from 'react-router-dom';

function ForgotPassword() {
    return (
        <div className="login-page">
            <div className="login-box">
                <h1>Password Reset</h1>
                <p>
                    Password reset by email is not currently available in this
                    HRMS application. If you cannot access your account, please
                    contact your HR administrator.
                </p>
                <Link to="/login">Back to Login</Link>
            </div>
        </div>
    );
}

export default ForgotPassword;
