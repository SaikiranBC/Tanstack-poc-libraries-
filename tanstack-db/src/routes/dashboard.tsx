import { createFileRoute } from '@tanstack/react-router';
import { useLiveQuery } from '@tanstack/react-db';
import Navbar from '../components/Navbar';
import ProtectedRoute from '../components/ProtectedRoute';
import { authCollection } from '../store/authStore';
import { usersCollection } from '../store/userStore';
import type { UserRecord } from '../store/userStore';
import { useState } from 'react';

export const Route = createFileRoute('/dashboard')({
    component: DashboardPage,
});

function DashboardPage() {
    const { data: authUsers } = useLiveQuery((q) => q.from({ users: authCollection }));
    const activeUser = authUsers?.[0];

    // Reactive subscription to all users in CRUD collection
    const { data: crudUsers } = useLiveQuery((q) => q.from({ users: usersCollection }));

    // Form inputs state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('Member');
    const [editingUserId, setEditingUserId] = useState<string | null>(null);

    // Save or update record
    const handleSaveUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email) return;

        if (editingUserId) {
            // UPDATE: Modify active record in TanStack DB collection
            usersCollection.update(editingUserId, (draft) => {
                draft.name = name;
                draft.email = email;
                draft.role = role;
            });
            setEditingUserId(null);
        } else {
            // CREATE: Insert new record into TanStack DB collection
            const newUser: UserRecord = {
                id: Date.now().toString(),
                name,
                email,
                role,
            };
            usersCollection.insert(newUser);
        }

        // Reset form
        setName('');
        setEmail('');
        setRole('Member');
    };

    // Trigger edit mode
    const handleEditClick = (user: UserRecord) => {
        setEditingUserId(user.id);
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
    };

    // DELETE: Remove record from TanStack DB collection
    const handleDeleteClick = (userId: string) => {
        usersCollection.delete(userId);
    };

    // Cancel edit mode
    const handleCancelEdit = () => {
        setEditingUserId(null);
        setName('');
        setEmail('');
        setRole('Member');
    };

    return (
        <ProtectedRoute>
            <Navbar />

            <div className="dashboard-container">
                <div className="dashboard-header">
                    <h1 className="dashboard-title">Dashboard</h1>
                    <p className="dashboard-subtitle">
                        Welcome, <strong>{activeUser?.name}</strong>. Manage system users reactively with TanStack DB.
                    </p>
                </div>

                <div className="dashboard-grid">
                    {/* User profile details */}
                    <div className="profile-card">
                        <h3>Active Session Details</h3>
                        <p style={{ marginTop: '10px' }}><strong>Email:</strong> {activeUser?.email}</p>
                        <p><strong>DB Connection Status:</strong> <span style={{ color: '#00cc66', fontWeight: 'bold' }}>Active & Synced</span></p>
                    </div>

                    {/* CRUD Interface card */}
                    <div className="metric-card">
                        <h3>{editingUserId ? 'Edit User' : 'Add New User'}</h3>
                        <form onSubmit={handleSaveUser} className="crud-form">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Jane Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    placeholder="jane@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Role</label>
                                <select
                                    className="form-input"
                                    style={{ height: '36px' }}
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="Admin">Admin</option>
                                    <option value="Member">Member</option>
                                    <option value="Guest">Guest</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', width: '100%', marginTop: '10px' }}>
                                <button type="submit" className="btn-primary" style={{ flex: 1, padding: '8px' }}>
                                    {editingUserId ? 'Save Changes' : 'Add User'}
                                </button>
                                {editingUserId && (
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        style={{ padding: '8px' }}
                                        onClick={handleCancelEdit}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* CRUD Listings Card */}
                    <div className="profile-card">
                        <h3>Registered Users ({crudUsers?.length || 0})</h3>
                        {crudUsers && crudUsers.length > 0 ? (
                            <table className="crud-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {crudUsers.map((user) => (
                                        <tr key={user.id}>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>
                                                <span style={{
                                                    fontSize: '12px',
                                                    padding: '2px 6px',
                                                    borderRadius: '4px',
                                                    background: user.role === 'Admin' ? '#e1f5fe' : '#efebe9',
                                                    color: user.role === 'Admin' ? '#0288d1' : '#5d4037',
                                                    fontWeight: 'bold'
                                                }}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    className="btn-edit"
                                                    onClick={() => handleEditClick(user)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    className="btn-danger"
                                                    onClick={() => handleDeleteClick(user.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p style={{ marginTop: '15px', color: '#666', fontStyle: 'italic' }}>
                                No users found in database collection. Add one using the form above.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}