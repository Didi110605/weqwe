/**
 * Хранилище данных (OOP) — localStorage без сервера и БД.
 */
export class DataStore {
  #keys = { users: 'prf_users', apps: 'prf_apps', reviews: 'prf_reviews' };

  #get(key) {
    return JSON.parse(localStorage.getItem(key) || '[]');
  }

  #save(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
  }

  #nextId(list) {
    return list.length ? Math.max(...list.map((x) => x.id)) + 1 : 1;
  }

  getUsers() {
    return this.#get(this.#keys.users);
  }

  findUser(login) {
    return this.getUsers().find((u) => u.login === login);
  }

  register(user) {
    const users = this.getUsers();
    if (users.some((u) => u.login === user.login)) return { ok: false };
    users.push({ ...user, id: this.#nextId(users) });
    this.#save(this.#keys.users, users);
    return { ok: true };
  }

  login(login, password) {
    const u = this.getUsers().find((x) => x.login === login);
    return u && u.password === password ? u : null;
  }

  getApps() {
    return this.#get(this.#keys.apps);
  }

  appsByUser(login) {
    return this.getApps().filter((a) => a.userLogin === login);
  }

  addApp(app) {
    const apps = this.getApps();
    const item = {
      ...app,
      id: this.#nextId(apps),
      status: 'Новая',
      createdAt: new Date().toLocaleString('ru-RU'),
    };
    apps.push(item);
    this.#save(this.#keys.apps, apps);
    return item;
  }

  updateAppStatus(id, status) {
    const apps = this.getApps();
    const i = apps.findIndex((a) => a.id === id);
    if (i >= 0) {
      apps[i].status = status;
      this.#save(this.#keys.apps, apps);
    }
  }

  getReviews() {
    return this.#get(this.#keys.reviews);
  }

  getReview(appId) {
    return this.getReviews().find((r) => r.applicationId === appId);
  }

  addReview(applicationId, userLogin, rating, comment) {
    const reviews = this.getReviews();
    if (reviews.some((r) => r.applicationId === applicationId)) return false;
    reviews.push({ applicationId, userLogin, rating, comment });
    this.#save(this.#keys.reviews, reviews);
    return true;
  }
}

export const store = new DataStore();
