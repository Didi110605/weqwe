import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import ImageSlider from '../components/ImageSlider';
import { UserRoute } from '../components/ProtectedRoute';
import { useAuth } from '../context/AuthContext';
import { store } from '../lib/storage';
import { statusBadgeClass, canLeaveReview } from '../lib/constants';

function AccountContent() {
  const { user } = useAuth();
  const [apps, setApps] = useState(() => store.appsByUser(user.login));

  const refresh = () => setApps(store.appsByUser(user.login));

  const submitReview = (appId, e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const rating = +fd.get('rating');
    const comment = fd.get('comment')?.toString().trim();
    if (store.addReview(appId, user.login, rating, comment)) refresh();
  };

  return (
    <Layout>
      <h1 className="h3 page-title">Личный кабинет</h1>
      <p className="text-muted">
        Здравствуйте, <strong>{user.full_name || user.login}</strong>!
      </p>

      <ImageSlider />

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h5 mb-0">Мои заявки</h2>
        <Link to="/application" className="btn btn-sm btn-primary">
          Новая заявка
        </Link>
      </div>

      {apps.length === 0 ? (
        <div className="alert alert-info">
          Заявок нет. <Link to="/application">Подать заявку</Link>
        </div>
      ) : (
        apps.map((a) => {
          const rev = store.getReview(a.id);
          return (
            <div key={a.id} className="card app-card shadow-sm mb-3">
              <div className="card-body">
                <span className={`badge ${statusBadgeClass(a.status)}`}>{a.status}</span>
                <small className="text-muted float-end">№{a.id}</small>
                <p className="fw-semibold mt-2 mb-1">{a.transport}</p>
                <p className="small mb-0 text-muted">
                  Дата начала: {a.startDate} · Оплата: {a.payment}
                </p>
                <p className="small mb-0 text-muted">Создана: {a.createdAt}</p>
                {rev ? (
                  <p className="small text-success mt-2 mb-0">
                    Ваш отзыв: ★{rev.rating} — {rev.comment}
                  </p>
                ) : canLeaveReview(a.status) ? (
                  <form className="row g-2 mt-2" onSubmit={(e) => submitReview(a.id, e)}>
                    <div className="col-4">
                      <select name="rating" className="form-select form-select-sm" required defaultValue="">
                        <option value="" disabled>
                          Оценка
                        </option>
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>
                            {n} ★
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-8">
                      <input
                        name="comment"
                        className="form-control form-control-sm"
                        placeholder="Отзыв об обучении"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-sm btn-success w-100">
                        Отправить отзыв
                      </button>
                    </div>
                  </form>
                ) : (
                  <p className="small text-muted mt-2 mb-0">
                    Отзыв доступен после завершения обучения администратором
                  </p>
                )}
              </div>
            </div>
          );
        })
      )}
    </Layout>
  );
}

export default function Account() {
  return (
    <UserRoute>
      <AccountContent />
    </UserRoute>
  );
}
