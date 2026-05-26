import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { authCollection } from '../store/authStore';

export const Route = createFileRoute('/login')({
    component: LoginPage,
});

function LoginPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (email === 'admin@gmail.com' && password === '1234') {
            const user = {
                id: 1,
                name: 'Sai Kiran',
                email,
                token: 'sample-token',
            };

            authCollection.insert(user);

            // Set session Cookie for inspector visibility
            document.cookie = `username=${user.name}; path=/; max-age=3600; SameSite=Lax`;

            navigate({
                to: '/dashboard',
            });
        } else {
            setError('Invalid email or password. Use admin@gmail.com / 1234');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title">TanStack DB</h2>
                <p className="login-subtitle">Proof of Concept Dashboard</p>

                {error && (
                    <div className="alert-toast">
                        <span>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-input"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-primary">
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}