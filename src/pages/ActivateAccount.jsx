import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { activateEmployee } from '../services/employeeService';

function ActivateAccount() {
    const [params] = useSearchParams();
    const token = params.get('token') || '';
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setSuccess('');
        if (!token) {
            setError('Activation token is missing. Please open the full link from your HR email.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setLoading(true);
        try {
            const result = await activateEmployee({ token, password });
            setSuccess(result.message || 'Account activated. You can now sign in with your employee ID and password.');
        } catch (err) {
            setError(err.message || 'Activation failed. The link may be expired or invalid.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-page">
            <div className="login-box">
                <h1>Activate HRMS Account</h1>
                <p>Create a password to activate your employee login.</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="password">New password</label>
                        <input id="password" type="password" minLength={8} maxLength={72} required value={password} onChange={e => setPassword(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm password</label>
                        <input id="confirmPassword" type="password" minLength={8} maxLength={72} required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                    </div>
                    {error && <p role="alert">{error}</p>}
                    {success && <p role="status">{success}</p>}
                    <button type="submit" disabled={loading}>{loading ? 'Activating…' : 'Activate Account'}</button>
                </form>
                <Link to="/login">Back to Login</Link>
            </div>
        </div>
    );
}

export default ActivateAccount;
