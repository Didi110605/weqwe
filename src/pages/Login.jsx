import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { ADMIN_LOGIN, ADMIN_PASSWORD } from '../lib/constants';

export default function Login() {
  const { user, isAdmin, loginUser, loginAdmin } = useAuth();
  const navigate = useNavigate();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) return <Navigate to="/account" replace />;
  if (isAdmin) return <Navigate to="/admin" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (login === ADMIN_LOGIN && password === ADMIN_PASSWORD) {
      loginAdmin(login, password);
      navigate('/admin');
      return;
    }
    if (loginUser(login, password)) {
      navigate('/account');
      return;
    }
    setError('Неверный логин или пароль. Проверьте данные и попробуйте снова.');
  };

  return (
    <Layout>
      <div className="auth-wrap">
        <h1 className="h3 page-title text-center mb-4">Вход в систему</h1>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit} className="card card-form p-4">
          <div className="mb-3">
            <label className="form-label" htmlFor="login">
              Логин
            </label>
            <input
              className="form-control"
              id="login"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
              autoComplete="username"
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">
              Пароль
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Войти
          </button>
        </form>
        <p className="text-center mt-3">
          <Link to="/register">Еще не зарегистрированы? Регистрация</Link>
        </p>
        <p className="text-center mt-2 small text-muted">
          <Link to="/admin">Вход для администратора</Link>
        </p>
      </div>
    </Layout>
  );
}
