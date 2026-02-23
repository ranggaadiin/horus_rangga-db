# Horus User Management

Aplikasi manajemen pengguna. Flask + React.

---

## Stack

**Backend**
- Python / Flask
- PostgreSQL
- Flask-JWT-Extended
- Flask-Bcrypt
- Flask-SQLAlchemy

**Frontend**
- React 18 + Vite
- React Router v6
- Axios
- Zustand

---

## Struktur Project

```
horus/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   ├── requirements.txt
│   └── run.py
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── hooks/
    │   ├── router/
    │   ├── services/
    │   ├── store/
    │   ├── styles/
    │   └── views/
    ├── .env.example
    └── package.json
```

---

## Setup Backend

```bash
cd backend

python -m venv venv
source venv/bin/activate
# Windows: venv\Scripts\activate

pip install -r requirements.txt

cp .env.example .env
# edit .env
```

Isi `.env`:

```
FLASK_DEBUG=True
DATABASE_URL=postgresql://postgres:PASSWORD@localhost:5432/horus_db
JWT_SECRET_KEY=isi-random-string-panjang
SECRET_KEY=isi-random-string-lain
```

Buat database dan jalankan migrasi:

```bash
flask db init
flask db migrate -m "create users table"
flask db upgrade

python run.py
```

Backend berjalan di `http://localhost:5000`

---

## Setup Frontend

```bash
cd frontend

npm install

cp .env.example .env
# edit .env
```

Isi `.env`:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

```bash
npm run dev
```

Frontend berjalan di `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint | Auth | Keterangan |
|--------|----------|------|------------|
| POST | /api/users/register | - | Registrasi user baru |
| POST | /api/users/login | - | Login, dapat token JWT |
| GET | /api/users | JWT | Ambil semua user |
| PUT | /api/users/:id | JWT | Update data user |
| DELETE | /api/users/:id | JWT | Hapus user |

---

## Requirement

- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
