import { Link, useNavigate } from 'react-router-dom';
import { APP_NAME } from '../lib/constants';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <nav className="navbar navbar-lemon shadow-sm">
        <div className="container app-container">
          <Link className="navbar-brand fw-bold" to="/">
            {APP_NAME}
          </Link>
          <div className="navbar-nav ms-auto flex-row gap-2">
            {user && (
              <>
                <Link className="nav-link" to="/account">
                  Кабинет
                </Link>
                <Link className="nav-link" to="/application">
                  Заявка
                </Link>
              </>
            )}
            {isAdmin && (
              <Link className="nav-link" to="/admin">
                Админ
              </Link>
            )}
            {(user || isAdmin) && (
              <button type="button" className="nav-link btn btn-link" onClick={handleLogout}>
                Выход
              </button>
            )}
          </div>
        </div>
      </nav>
      <main className="container app-container py-4 flex-grow-1">{children}</main>
      <footer className="site-footer py-3">
        <div className="container app-container text-center small">
          {APP_NAME} — курсы для водителей пассажирского транспорта
        </div>
      </footer>
    </div>
  );
}
