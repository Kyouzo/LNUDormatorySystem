# LNU Dormitory Portal

Demo dormitory management web app built with HTML, CSS, vanilla JavaScript, PHP, and MySQL/MariaDB. No frontend build step is required.

> **Demo only:** Data and accounts are sample records. Do not enter real resident or payment information. The Docker/Render demo rebuilds its database on every start, and uploaded files are not durable. This project is not configured for production use.

## Features

- **Students:** view room and account status, use a QR gate pass, review attendance, payments, violations, and announcements, and update permitted profile details.
- **Dorm administrators:** approve registrations, manage student records and room assignments, review attendance and curfew activity, verify payment receipts, record violations, and publish announcements.
- **Security personnel:** view announcements and attendance, scan QR passes for IN/OUT and curfew records, and review scan history.

## Local setup with XAMPP

1. Place the project at `C:\xampp\htdocs\LNUDormatorySystem\`.
2. Start Apache and MySQL in the XAMPP Control Panel.
3. Create the `lnudormatorysystem` database. Import `database/schema.sql`, then `database/seed.sql` using phpMyAdmin.
4. If needed, copy `connection/.env.example` to `connection/.env` and set your database values. Do not commit `.env` files.
5. Open `http://localhost/LNUDormatorySystem/login/login.html`.

## Docker demo

```sh
docker build -t lnu-dormitory-portal .
docker run --rm -p 8080:10000 lnu-dormitory-portal
```

Open `http://localhost:8080/login/login.html`. The container seeds the database on every start; account changes and uploads will be lost after restart.

## Configuration and docs

See `connection/.env.example` for database, room-capacity, curfew, QR, and session settings. See the [API reference](database/API.md) for backend endpoints and [Render deployment notes](DEPLOY-RENDER.md) for demo deployment limits.