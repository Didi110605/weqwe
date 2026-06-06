# Git: инициализация и коммиты по этапам

Инструкция для проекта **«Пассажирам.РФ»**. По заданию файлы должны храниться в репозитории, а **перед началом каждого нового этапа** — сделать **не менее 3 промежуточных коммитов** на предыдущем этапе.

Ниже — рекомендуемая разбивка этапов и готовые команды. Выполняйте их в корне проекта (папка с `package.json`).

> **GitHub Desktop не нужен.** Для задания достаточно программы **Git** и терминала в Cursor (или встроенной панели Source Control).

---

## 0. Установка Git

### Проверка: уже установлен или нет

Откройте терминал в Cursor: **Terminal → New Terminal** (на Windows — **PowerShell** или **Git Bash**) и выполните:

```bash
git --version
```

Если видите что-то вроде `git version 2.43.0` — **Git уже есть**, переходите к [разделу 1](#1-подготовка-один-раз).

Если команда не найдена (`command not found`, `'git' is not recognized...`) — установите Git по инструкции для вашей системы ниже.

---

### Windows

#### Способ 1 (рекомендуется): Git for Windows

1. Откройте https://git-scm.com/download/win  
2. Скачайте установщик (64-bit, если система 64-разрядная).  
3. Запустите `.exe` и нажимайте **Next** с настройками по умолчанию.  
4. Важные пункты мастера установки (можно оставить как предлагает установщик):
   - **Adjusting your PATH environment** → *Git from the command line and also from 3rd-party software* (чтобы `git` работал в PowerShell и Cursor).
   - **Choosing the default editor** — любой (Notepad, VS Code).
   - **Git Credential Manager** — можно включить (для GitHub позже).
5. Завершите установку (**Finish**).
6. **Закройте и снова откройте** Cursor (или терминал).
7. Проверка в терминале Cursor:

```bash
git --version
```

#### Способ 2: через winget (Windows 11 / 10)

В **PowerShell** или **Терминале Windows**:

```powershell
winget install --id Git.Git -e --source winget
```

После установки перезапустите терминал и выполните `git --version`.

#### Где вводить команды на Windows

| Терминал | Когда использовать |
|----------|-------------------|
| **Терминал в Cursor** | Основной вариант для `git add`, `git commit` |
| **Git Bash** | Появляется после установки Git; те же команды, что в инструкции |
| **PowerShell** | Подходит, если Git добавлен в PATH |

Команды из этой инструкции (`git init`, `git commit` и т.д.) **одинаковые** в Cursor, Git Bash и PowerShell.

#### Переход в папку проекта (Windows)

Подставьте свой путь к папке с `package.json`, например:

```bash
cd "C:\Users\ИмяПользователя\Desktop\Task Management Web App — копия"
```

Или в PowerShell:

```powershell
cd "$env:USERPROFILE\Desktop\Task Management Web App — копия"
```

---

### macOS

#### Способ 1 (рекомендуется): Command Line Tools

В терминале:

```bash
xcode-select --install
```

Откроется окно установки — нажмите **Установить** и дождитесь окончания (может занять 10–20 минут).

После установки снова проверьте:

```bash
git --version
```

#### Способ 2: через Homebrew

Если у вас установлен [Homebrew](https://brew.sh):

```bash
brew install git
git --version
```

#### Способ 3: установщик с сайта

1. Откройте https://git-scm.com/download/mac  
2. Скачайте и установите пакет (.dmg)  
3. Перезапустите терминал и выполните `git --version`

#### Переход в папку проекта (macOS)

```bash
cd "/Users/ВашеИмя/Desktop/Task Management Web App — копия"
```

---

### Имя и e-mail для коммитов (один раз, все ОС)

Git подписывает коммиты именем и почтой. Укажите свои данные (можно учебную почту):

```bash
git config --global user.name "Ваше Имя"
git config --global user.email "your.email@example.com"
```

Проверка:

```bash
git config --global user.name
git config --global user.email
```

Эти команды настраивают Git **на всём компьютере**, не только в одном проекте.

### Частые вопросы

| Вопрос | Ответ |
|--------|--------|
| Нужен ли GitHub Desktop? | **Нет**, достаточно Git + терминал |
| Нужен ли аккаунт на github.com для коммитов? | **Нет**, коммиты делаются локально в папке проекта |
| Windows: `'git' is not recognized` после установки | Перезапустите Cursor; проверьте, что при установке выбран пункт PATH (см. выше) |
| macOS: нужен ли Xcode целиком? | **Нет**, только **Command Line Tools** |

---

## 1. Подготовка (один раз)

Перейдите в папку проекта (путь — см. [Windows](#windows) или [macOS](#macos)):

```bash
cd "путь/к/папке/с/package.json"
```

Убедитесь, что Git установлен (см. [раздел 0](#0-установка-git)):

```bash
git --version
```

Инициализация репозитория:

```bash
git init
```

Файл `.gitignore` уже есть (`node_modules`, `dist` и т.д.). Убедитесь, что **не** попадают в коммит:

- `node_modules/`
- `dist/`
- `.env` (если появится)
- личные пароли и ключи

Проверка перед коммитом:

```bash
git status
```

---

## 2. Этапы работы и минимум 3 коммита на этап

| Этап | Содержание | Примеры коммитов (≥3) |
|------|------------|------------------------|
| **0** | Каркас проекта | `init`, `deps`, `routing` |
| **1** | Регистрация и вход | `register form`, `validation`, `login` |
| **2** | Заявка и личный кабинет | `application page`, `slider`, `account list` |
| **3** | Панель администратора | `admin auth`, `filters sort`, `pagination modal` |
| **4** | Оформление (модуль 2) | `layout 390px`, `lemon theme`, `slider assets` |

> **Важно:** не переходите к следующему этапу, пока на текущем не сделано **минимум 3 коммита** с осмысленными сообщениями.

---

## 3. Если проект уже готов (как сейчас)

Можно **восстановить историю** для отчёта: несколько коммитов с логичным порядком файлов. Пример для **уже собранного** проекта:

### Этап 0 — каркас (3 коммита)

```bash
git add package.json vite.config.js index.html .gitignore README.md
git commit -m "chore: инициализация Vite и зависимостей React"

git add src/main.jsx src/App.jsx src/index.css
git commit -m "feat: точка входа и маршрутизация приложения"

git add src/lib/ src/services/ src/context/
git commit -m "feat: константы, DataStore (localStorage) и AuthContext"
```

### Этап 1 — регистрация и вход (3 коммита)

```bash
git add src/components/FieldHint.jsx src/components/DateInput.jsx
git commit -m "feat: компоненты подсказок и ввода даты ДД.ММ.ГГГГ"

git add src/pages/Register.jsx
git commit -m "feat: страница регистрации с валидацией полей"

git add src/pages/Login.jsx src/components/Layout.jsx src/components/ProtectedRoute.jsx
git commit -m "feat: страница входа и навигация между регистрацией и входом"
```

### Этап 2 — заявка и кабинет (3 коммита)

```bash
git add src/pages/Application.jsx
git commit -m "feat: форма заявки с выпадающими списками"

git add src/components/ImageSlider.jsx public/images/slider/
git commit -m "feat: слайдер — 4 изображения, автопрокрутка 3 с, кнопки назад/вперёд"

git add src/pages/Account.jsx
git commit -m "feat: личный кабинет — список заявок и отзывы после завершения обучения"
```

### Этап 3 — администратор (3 коммита)

```bash
git add src/pages/Admin.jsx
git commit -m "feat: вход администратора Admin26 / Demo20"

# Если правили Admin.jsx частями — можно разбить на 2–3 коммита:
# git commit -m "feat: фильтры и сортировка заявок"
# git commit -m "feat: пагинация списка заявок"
# git commit -m "feat: всплывающие уведомления и подтверждение смены статуса"
```

Если один файл — всё равно сделайте **3 коммита**, временно откатываясь (`git reset`) или деля изменения вручную при следующей доработке.

### Этап 4 — оформление (3 коммита)

```bash
git add src/index.css
git commit -m "style: вёрстка под ширину 390px и общий layout"

git add src/components/Layout.jsx
git commit -m "style: шапка и подвал в пастельной лимонной палитре"

git add public/images/slider/*.svg
git commit -m "style: слайды слайдера в лимонных пастельных тонах"
```

---

## 4. Работа «с нуля» по этапам (рекомендуемый порядок)

При разработке с начала делайте коммит **после каждого законченного шага**, а не один раз в конце дня.

**Пример этапа «Регистрация»:**

1. Разметка формы без логики → `git add ... && git commit -m "feat(register): разметка формы регистрации"`
2. Валидация логина и пароля → `git commit -m "feat(register): валидация логина и пароля"`
3. Остальные поля и сохранение в localStorage → `git commit -m "feat(register): сохранение пользователя в localStorage"`

**Перед этапом «Вход»** проверьте:

```bash
git log --oneline -5
```

Должно быть **≥3** коммита, относящихся к регистрации/предыдущему этапу.

---

## 5. Полезные команды

| Действие | Команда |
|----------|---------|
| Статус | `git status` |
| История | `git log --oneline` |
| Что изменилось | `git diff` |
| Добавить всё (осторожно) | `git add -A` |
| Коммит | `git commit -m "краткое описание"` |
| Отменить незакоммиченные правки в файле | `git checkout -- путь/к/файлу` |

Просмотр последних коммитов с датой:

```bash
git log --oneline --graph -15
```

---

## 6. Сообщения коммитов

Пишите **кратко и по-русски или по-английски** — главное, чтобы было понятно, что сделано:

- `feat: ...` — новая функция  
- `fix: ...` — исправление  
- `style: ...` — только внешний вид  
- `chore: ...` — настройка проекта, зависимости  

**Плохо:** `правки`, `финал`, `всё`  
**Хорошо:** `feat: валидация логина при регистрации`, `feat: пагинация в панели администратора`

---

## 7. Удалённый репозиторий (GitHub / GitLab), по желанию

На сайте создайте **пустой** репозиторий без README.

```bash
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/passazhiram-rf.git
git push -u origin main
```

Для каждого этапа можно пушить после трёх коммитов:

```bash
git push
```

---

## 8. Чек-лист перед сдачей

- [ ] `git init` выполнен, есть история коммитов  
- [ ] На **каждом** этапе задания — **не менее 3** коммитов  
- [ ] В репозитории нет `node_modules` и `dist`  
- [ ] Сообщения коммитов отражают суть изменений  
- [ ] `git log --oneline` можно показать преподавателю / приложить скрин к отчёту  

---

## 9. Пример вывода для отчёта

```bash
git log --oneline
```

Скопируйте вывод в пояснительную записку или сделайте скриншот — так видно соблюдение требования «≥3 коммита на этап».

Если преподаватель просит **ссылку на репозиторий**, добавьте URL после `git push` в отчёт.
