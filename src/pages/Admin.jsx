import { useState, useMemo } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { store } from '../lib/storage';
import { TRANSPORT, STATUSES } from '../lib/constants';

const PER_PAGE = 5;

function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="toast-zone">
      <div className="toast show align-items-center text-white bg-success border-0" role="alert">
        <div className="d-flex">
          <div className="toast-body">{message}</div>
          <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={onClose} aria-label="Закрыть" />
        </div>
      </div>
    </div>
  );
}

function ConfirmModal({ title, body, onConfirm, onCancel }) {
  if (!title) return null;
  return (
    <div className="modal-backdrop-custom" role="dialog" aria-modal="true">
      <div className="modal-dialog-custom">
        <h2 className="h5 mb-2">{title}</h2>
        <p className="small text-muted mb-3">{body}</p>
        <div className="d-flex gap-2">
          <button type="button" className="btn btn-primary flex-grow-1" onClick={onConfirm}>
            Подтвердить
          </button>
          <button type="button" className="btn btn-outline-secondary flex-grow-1" onClick={onCancel}>
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminLogin() {
  const { loginAdmin } = useAuth();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);

  if (ok) return <Navigate to="/admin" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginAdmin(login, password)) setOk(true);
    else setError('Неверные данные администратора');
  };

  return (
    <Layout>
      <div className="auth-wrap">
        <h1 className="h4 page-title mb-3">Панель администратора</h1>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit} className="card card-form p-4">
          <div className="mb-3">
            <label className="form-label">Логин</label>
            <input className="form-control" value={login} onChange={(e) => setLogin(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Пароль</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Войти
          </button>
        </form>
        <p className="text-center mt-3">
          <Link to="/">На страницу входа</Link>
        </p>
      </div>
    </Layout>
  );
}

function AdminPanel() {
  const [tick, setTick] = useState(0);
  const [fStatus, setFStatus] = useState('');
  const [fTransport, setFTransport] = useState('');
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState(-1);
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState('');
  const [pendingStatus, setPendingStatus] = useState({});
  const [confirm, setConfirm] = useState(null);

  const refresh = () => setTick((t) => t + 1);

  const all = useMemo(() => {
    void tick;
    return store.getApps().map((a) => {
      const u = store.findUser(a.userLogin);
      return { ...a, full_name: u?.full_name || a.userLogin };
    });
  }, [tick]);

  const filtered = useMemo(() => {
    let list = [...all];
    if (fStatus) list = list.filter((a) => a.status === fStatus);
    if (fTransport) list = list.filter((a) => a.transport === fTransport);
    list.sort((a, b) => {
      let va = a[sortKey];
      let vb = b[sortKey];
      if (sortKey === 'id') {
        va = +va;
        vb = +vb;
      }
      if (va < vb) return -sortDir;
      if (va > vb) return sortDir;
      return 0;
    });
    return list;
  }, [all, fStatus, fTransport, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const slice = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => -d);
    else {
      setSortKey(key);
      setSortDir(-1);
    }
    setPage(1);
  };

  const requestSaveStatus = (id) => {
    const status = pendingStatus[id];
    if (!status) return;
    const app = all.find((a) => a.id === id);
    setConfirm({
      id,
      status,
      body: `Заявка №${id} (${app?.full_name}): установить статус «${status}»?`,
    });
  };

  const confirmSave = () => {
    if (!confirm) return;
    store.updateAppStatus(confirm.id, confirm.status);
    setToast(`Статус заявки №${confirm.id}: ${confirm.status}`);
    setConfirm(null);
    refresh();
    setTimeout(() => setToast(''), 3500);
  };

  const SortTh = ({ col, label }) => (
    <th onClick={() => toggleSort(col)}>
      {label}
      {sortKey === col ? (sortDir === 1 ? ' ↑' : ' ↓') : ''}
    </th>
  );

  return (
    <Layout>
      <Toast message={toast} onClose={() => setToast('')} />
      <ConfirmModal
        title="Изменение статуса"
        body={confirm?.body}
        onConfirm={confirmSave}
        onCancel={() => setConfirm(null)}
      />

      <h1 className="h3 page-title mb-4">Управление заявками</h1>

      <form
        className="card p-3 mb-3 shadow-sm"
        onSubmit={(e) => {
          e.preventDefault();
          setPage(1);
        }}
      >
        <div className="row g-2 align-items-end">
          <div className="col-6">
            <label className="form-label small">Статус</label>
            <select className="form-select form-select-sm" value={fStatus} onChange={(e) => setFStatus(e.target.value)}>
              <option value="">Все</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6">
            <label className="form-label small">Транспорт</label>
            <select
              className="form-select form-select-sm"
              value={fTransport}
              onChange={(e) => setFTransport(e.target.value)}
            >
              <option value="">Все</option>
              {TRANSPORT.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6">
            <button type="submit" className="btn btn-primary btn-sm w-100">
              Применить фильтр
            </button>
          </div>
          <div className="col-6">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm w-100"
              onClick={() => {
                setFStatus('');
                setFTransport('');
                setPage(1);
              }}
            >
              Сброс
            </button>
          </div>
        </div>
      </form>

      <div className="table-responsive card shadow-sm">
        <table className="table table-hover admin-table mb-0">
          <thead className="table-light">
            <tr>
              <SortTh col="id" label="№" />
              <th>ФИО</th>
              <SortTh col="transport" label="Трансп." />
              <SortTh col="startDate" label="Дата" />
              <SortTh col="status" label="Статус" />
              <th />
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center text-muted py-3">
                  Нет заявок
                </td>
              </tr>
            ) : (
              slice.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>
                    <strong>{a.full_name}</strong>
                    <br />
                    <small className="text-muted">{a.userLogin}</small>
                  </td>
                  <td>{a.transport}</td>
                  <td>{a.startDate}</td>
                  <td>
                    <span className="badge bg-secondary">{a.status}</span>
                  </td>
                  <td>
                    <select
                      className="form-select form-select-sm mb-1"
                      value={pendingStatus[a.id] ?? a.status}
                      onChange={(e) =>
                        setPendingStatus((p) => ({ ...p, [a.id]: e.target.value }))
                      }
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary w-100"
                      onClick={() => requestSaveStatus(a.id)}
                    >
                      Сохранить
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <nav className="mt-3">
          <ul className="pagination pagination-sm justify-content-center flex-wrap">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <li key={p} className={`page-item ${p === currentPage ? 'active' : ''}`}>
                <button type="button" className="page-link" onClick={() => setPage(p)}>
                  {p}
                </button>
              </li>
            ))}
          </ul>
          <p className="text-center text-muted small mb-0">
            Всего: {filtered.length} · стр. {currentPage} / {totalPages}
          </p>
        </nav>
      )}
    </Layout>
  );
}

export default function Admin() {
  const { isAdmin } = useAuth();
  return isAdmin ? <AdminPanel /> : <AdminLogin />;
}
