import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function UserRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" replace />;
}
