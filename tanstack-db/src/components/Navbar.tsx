// It does 4 major things:

// Reads logged-in user data reactively from TanStack DB
// Displays the active logged-in user
// Handles logout functionality
// Clears browser persistence + redirects to login

import { useNavigate } from '@tanstack/react-router';
import { useLiveQuery } from '@tanstack/react-db'; //reactive database subscriptions , insert(), update(), Dlt() -- auto renders
import { authCollection } from '../store/authStore';

const Navbar = () => {
    const navigate = useNavigate();
    const { data: users } = useLiveQuery((q) => q.from({ users: authCollection }));
    const user = users?.[0];

    const handleLogout = () => {
        if (user) {
            authCollection.delete(user.id);
        }

        // Expire the session Cookie for inspector cleanup
        document.cookie = "username=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

        navigate({
            to: '/login',
        });
    };

    return (
        <div className="navbar">
            <h3 className="navbar-brand">TanStack DB POC</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {user && (
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        Signed in as <strong>{user.name}</strong>
                    </span>
                )}
                <button className="btn-secondary" onClick={handleLogout}>Logout</button>
            </div>
        </div>
    );
};

export default Navbar;