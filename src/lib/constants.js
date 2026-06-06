export const APP_NAME = 'Пассажирам.РФ';
export const ADMIN_LOGIN = 'Admin26';
export const ADMIN_PASSWORD = 'Demo20';
export const TRANSPORT = ['Автобус', 'Электробус', 'Трамвай'];
export const PAYMENT = ['Наличные', 'Банковская карта', 'СБП'];
export const STATUSES = ['Новая', 'Идет обучение', 'Обучение завершено'];

export function validDate(d) {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(d);
  if (!m) return false;
  const day = +m[1];
  const mon = +m[2];
  const year = +m[3];
  const dt = new Date(year, mon - 1, day);
  return dt.getFullYear() === year && dt.getMonth() === mon - 1 && dt.getDate() === day;
}

export function statusBadgeClass(status) {
  if (status === 'Новая') return 'badge-status-new';
  if (status === 'Идет обучение') return 'badge-status-progress';
  return 'badge-status-done';
}

export function canLeaveReview(status) {
  return status === 'Обучение завершено';
}
