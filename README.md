# Waitlist with Next.js and MySQL

A product waitlist page with a real backend: sign-ups go through a **Next.js API route** and are stored in **MySQL** using **Knex**.

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white) ![Knex](https://img.shields.io/badge/Knex.js-D26B38) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- **Waitlist form** that collects an email and a phone number
- **API route** `POST /api/waitlist` that inserts into a `waitlist` table
- **Knex query builder** with the `mysql2` driver, configured from environment variables
- Clear success and error responses

## Getting started

Create the table:

```sql
CREATE TABLE waitlist (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Add `.env.local`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_DATABASE=waitlist_db
```

Then run:

```bash
npm install
npm run dev
```
