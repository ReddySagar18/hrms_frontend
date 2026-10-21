
import { useState } from 'react';
import { Link } from 'react-router-dom';

function ForgotPassword() {
    const [step, setStep] = useState(1);

    return (
        <div className="login-page">
            <div className="login-box">

                {step === 1 && (
                    <>
                        <h1>Forgot Password?</h1>
                        <p>
                            Enter the email address linked to your employee account.
                        </p>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                setStep(2);
                            }}
                        >
                            <div className="form-group">
                                <label htmlFor="email">Email ID</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <button type="submit">Send Code</button>
                        </form>

                        <Link to="/login">
                            Back to Login
                        </Link>
                    </>
                )}

                {step === 2 && (
                    <>
                        <h1>Verify Code</h1>
                        <p>
                            Enter the verification code sent to your email.
                        </p>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                setStep(3);
                            }}
                        >
                            <div className="form-group">
                                <label htmlFor="code">Verification Code</label>
                                <input
                                    id="code"
                                    type="text"
                                    placeholder="Enter verification code"
                                    required
                                />
                            </div>

                            <button type="submit">Verify Code</button>
                        </form>

                        <button
                            type="button"
                            className="secondary-button"
                            onClick={() => setStep(1)}
                        >
                            Resend Code
                        </button>
                    </>
                )}

                {step === 3 && (
                    <>
                        <h1>Reset Password</h1>
                        <p>Create a new password for your account.</p>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                alert('Password reset successful');
                            }}
                        >
                            <div className="form-group">
                                <label htmlFor="newPassword">
                                    New Password
                                </label>
                                <input
                                    id="newPassword"
                                    type="password"
                                    placeholder="Enter new password"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="confirmPassword">
                                    Confirm Password
                                </label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Confirm new password"
                                    required
                                />
                            </div>

                            <button type="submit">
                                Reset Password
                            </button>
                        </form>
                    </>
                )}

            </div>
        </div>
    );
}

export default ForgotPassword;

