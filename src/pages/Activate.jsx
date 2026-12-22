import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { activateEmployee } from '../services/employeeService';

function Activate() {
    const [params] = useSearchParams();
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const submit = async (event) => {
        event.preventDefault();
        setLoading(true);
        try {
            await activateEmployee({ token: params.get('token'), password });
            setMessage('Account activated. You can now log in.');
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-box">
                <h1>Activate account</h1>
                <form onSubmit={submit}>
                    <div>
                        <label htmlFor="password">New password</label>
                        <input id="password" type="password" minLength={8} required
                            value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    {message && <p>{message}</p>}
                    <button type="submit" disabled={loading}>Set password</button>
                </form>
                <Link to="/login">Go to login</Link>
            </div>
        </div>
    );
}

export default Activate;
