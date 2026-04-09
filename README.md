# 🚀 Web Auth App – Simple Authentication System

Aplikasi web sederhana untuk sistem autentikasi login menggunakan **Next.js + MySQL + JWT + HttpOnly Cookie**.

---

## 📸 Preview

### 🔐 Login Page
- Form email & password
- Show / Hide password
- Error handling
- Dark / Light mode

### 📊 Dashboard
- Protected route
- Menampilkan user login
- Logout system
- Responsive (mobile & desktop)

---

## 🧰 Tech Stack

### Frontend
- Next.js (App Router)
- React.js
- Tailwind CSS
- Lucide Icons

### Backend
- Next.js API Routes (Node.js)

### Database
- MySQL

### Authentication
- JWT (JSON Web Token)
- HttpOnly Cookie

### Security
- bcrypt (password hashing)
- Rate limiting (anti brute-force login)

### Testing
- Jest (Unit Test)

### Deployment
- Railway (App + MySQL)

---

## 🏗️ Arsitektur Project

```
src/
│
├── app/
│   ├── login/
│   ├── dashboard/
│   ├── api/
│   │   └── auth/
│   │       ├── login
│   │       ├── logout
│   │       └── me
│
├── lib/
│   ├── db.ts
│   ├── jwt.ts
│   ├── rate-limit.ts
│
├── tests/
│   └── login.test.ts
```

---

## 🔐 Authentication Flow

1. User login → POST `/api/auth/login`
2. Backend:
   - Validasi input
   - Cek user di database
   - Compare password (bcrypt)
   - Generate JWT
   - Simpan ke HttpOnly cookie
3. Redirect ke `/dashboard`
4. Dashboard hanya bisa diakses jika token valid
5. Logout → hapus cookie

---

## ⚙️ Cara Menjalankan di Lokal

### 1. Clone Repository

```bash
git clone https://github.com/username/web-auth-app.git
cd web-auth-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database MySQL

```sql
CREATE DATABASE auth_db;
```

### 4. Import Database

```bash
mysql -u root -p auth_db < auth_db.sql
```

### 5. Setup Environment

```env
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=auth_db
DB_PORT=3306

JWT_SECRET=your_secret_key
```

### 6. Jalankan Project

```bash
npm run dev
```

Buka:

http://localhost:3000/login

---

## 🔑 Akun Login

admin@gmail.com / 123456  
user1@gmail.com / 123456  
user2@gmail.com / 123456  

---

## 🧪 Unit Test

```bash
npm run test
```

---

## 🌐 Production

https://webauth-production-e3a0.up.railway.app/login

---
