import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import DateInput from '../components/DateInput';
import FieldHint from '../components/FieldHint';
import { UserRoute } from '../components/ProtectedRoute';
import { useAuth } from '../context/AuthContext';
import { store } from '../lib/storage';
import { TRANSPORT, PAYMENT, validDate } from '../lib/constants';

function ApplicationContent() {
  const { user } = useAuth();
  const [done, setDone] = useState(false);
  const [transport, setTransport] = useState('');
  const [startDate, setStartDate] = useState('');
  const [payment, setPayment] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!transport) err.transport = 'Выберите вид транспорта';
    if (!validDate(startDate.trim())) err.startDate = 'Формат: ДД.ММ.ГГГГ';
    if (!payment) err.payment = 'Выберите способ оплаты';
    setErrors(err);
    if (Object.keys(err).length) return;

    store.addApp({
      userLogin: user.login,
      transport,
      startDate: startDate.trim(),
      payment,
    });
    setDone(true);
  };

  if (done) {
    return (
      <Layout>
        <div className="alert alert-success">
          Заявка отправлена администратору! <Link to="/account">В личный кабинет</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <h1 className="h3 page-title mb-4">Заявка на обучение</h1>
      <form onSubmit={handleSubmit} className="card card-form p-4">
        <div className="mb-3">
          <label className="form-label" htmlFor="transport">
            Вид транспорта *
          </label>
          <select
            id="transport"
            className={`form-select ${errors.transport ? 'is-invalid' : ''}`}
            value={transport}
            onChange={(e) => setTransport(e.target.value)}
            required
          >
            <option value="">— Выберите —</option>
            {TRANSPORT.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <FieldHint message={errors.transport} />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="start_date">
            Удобная дата начала (ДД.ММ.ГГГГ) *
          </label>
          <DateInput
            id="start_date"
            className={`form-control ${errors.startDate ? 'is-invalid' : ''}`}
            value={startDate}
            onChange={setStartDate}
            required
          />
          <FieldHint message={errors.startDate} />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="payment">
            Способ оплаты *
          </label>
          <select
            id="payment"
            className={`form-select ${errors.payment ? 'is-invalid' : ''}`}
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            required
          >
            <option value="">— Выберите —</option>
            {PAYMENT.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <FieldHint message={errors.payment} />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Отправить заявку
        </button>
        <Link to="/account" className="btn btn-outline-secondary w-100 mt-2">
          Отмена
        </Link>
      </form>
    </Layout>
  );
}

export default function Application() {
  return (
    <UserRoute>
      <ApplicationContent />
    </UserRoute>
  );
}
