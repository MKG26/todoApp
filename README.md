# Todo App with Authentication

A full-stack todo application with user authentication built with Django REST Framework and React.

## Features

- ✅ User registration and login with JWT authentication
- ✅ Client-side password hashing with PBKDF2
- ✅ User-specific todos (each user sees only their own)
- ✅ Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Responsive UI

## Tech Stack

### Backend
- Django 6.0.1
- Django REST Framework
- djangorestframework-simplejwt (JWT authentication)
- django-cors-headers
- SQLite database

### Frontend
- React 19.2.4
- React Router DOM
- Axios
- crypto-js (for password hashing)

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

5. Generate a new SECRET_KEY and update `.env`:
```python
# In Python shell:
from django.core.management.utils import get_random_secret_key
print(get_random_secret_key())
```

6. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

7. Create superuser (optional):
```bash
python manage.py createsuperuser
```

8. Start development server:
```bash
python manage.py runserver
```

Backend will run on `http://127.0.0.1:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your API URL (optional, defaults to `http://127.0.0.1:8000`):
```
REACT_APP_API_URL=http://127.0.0.1:8000
```

5. Start development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/register/` - Register new user
- `POST /api/token/` - Login (get JWT tokens)
- `POST /api/token/refresh/` - Refresh access token

### Todos (Requires Authentication)
- `GET /api/todos/` - List all todos for logged-in user
- `POST /api/todos/add` - Create new todo
- `PUT /api/todos/<id>/update` - Update todo (toggle complete)
- `DELETE /api/todos/<id>/delete` - Delete todo

## Security Notes

⚠️ **Important**: This app implements client-side password hashing for educational purposes. In production:
- Use HTTPS to encrypt all traffic
- Consider using Django's built-in password hashing instead
- Never commit `.env` files or `db.sqlite3` to version control
- Generate a strong SECRET_KEY for production

## Project Structure

```
todoApp/
├── backend/
│   ├── backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── ...
│   ├── todo/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── authentication.py
│   │   └── ...
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── templates/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Todos.jsx
│   │   ├── utils/
│   │   │   └── hashPassword.js
│   │   └── App.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## License

MIT

## Contributing

Pull requests are welcome!
