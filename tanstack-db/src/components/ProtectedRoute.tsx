import { Navigate } from '@tanstack/react-router';
import { useLiveQuery } from '@tanstack/react-db';
import { authCollection } from '../store/authStore';

interface Props {
    children: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
    const { data: users } = useLiveQuery((q) => q.from({ users: authCollection }));

    if (!authCollection.isReady()) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif' }}>
                <p>Loading database...</p>
            </div>
        );
    }

    const user = users?.[0];

    if (!user) {
        return <Navigate to="/login" />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;