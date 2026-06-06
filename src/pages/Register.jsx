import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import DateInput from '../components/DateInput';
import FieldHint from '../components/FieldHint';
import { useAuth } from '../context/AuthContext';
import { store } from '../lib/storage';
import { validDate } from '../lib/constants';

export default function Register() {
  const { user } = useAuth();
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    login: '',
    password: '',
    full_name: '',
    birth_date: '',
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState({});

  if (user) return <Navigate to="/account" replace />;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    const l = form.login.trim();
    if (!/^[A-Za-z0-9]{6,}$/.test(l)) e.login = 'Латиница и цифры, минимум 6 символов';
    else if (store.findUser(l)) e.login = 'Логин уже занят';
    if (form.password.length < 8) e.password = 'Минимум 8 символов';
    if (!form.full_name.trim()) e.full_name = 'Введите ФИО';
    if (!validDate(form.birth_date.trim())) e.birth_date = 'Формат: ДД.ММ.ГГГГ';
    if (!form.phone.trim()) e.phone = 'Введите телефон';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Некорректный e-mail';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const result = store.register({
      login: form.login.trim(),
      password: form.password,
      full_name: form.full_name.trim(),
      birth_date: form.birth_date.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
    });
    if (!result.ok) {
      setErrors({ login: 'Логин уже занят' });
      return;
    }
    setDone(true);
  };

  return (
    <Layout>
      <div className="auth-wrap">
        <h1 className="h3 page-title text-center mb-4">Регистрация</h1>
        {done ? (
          <div className="alert alert-success">
            Регистрация успешна! <Link to="/">Войдите</Link> в систему.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card card-form p-4">
            {[
              ['login', 'Логин *', 'text'],
              ['password', 'Пароль *', 'password'],
              ['full_name', 'ФИО *', 'text'],
            ].map(([key, label, type]) => (
              <div className="mb-3" key={key}>
                <label className="form-label" htmlFor={key}>
                  {label}
                </label>
                <input
                  type={type}
                  id={key}
                  className={`form-control ${errors[key] ? 'is-invalid' : ''}`}
                  value={form[key]}
                  onChange={set(key)}
                  required
                />
                <FieldHint message={errors[key]} />
              </div>
            ))}
            <div className="mb-3">
              <label className="form-label" htmlFor="birth_date">
                Дата рождения (ДД.ММ.ГГГГ) *
              </label>
              <DateInput
                id="birth_date"
                className={`form-control ${errors.birth_date ? 'is-invalid' : ''}`}
                value={form.birth_date}
                onChange={(v) => setForm((f) => ({ ...f, birth_date: v }))}
                required
              />
              <FieldHint message={errors.birth_date} />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="phone">
                Телефон *
              </label>
              <input
                type="tel"
                id="phone"
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                value={form.phone}
                onChange={set('phone')}
                required
              />
              <FieldHint message={errors.phone} />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="email">
                E-mail *
              </label>
              <input
                type="email"
                id="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                value={form.email}
                onChange={set('email')}
                required
              />
              <FieldHint message={errors.email} />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Зарегистрироваться
            </button>
          </form>
        )}
        <p className="text-center mt-3">
          <Link to="/">Уже зарегистрированы? Вход</Link>
        </p>
      </div>
    </Layout>
  );
}
