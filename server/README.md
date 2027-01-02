# Server and database

Everything is saved in MongoDB, in the `ormoc_strays_oasis` database:

- `volunteers`: accounts from the sign-up page
- `events`: events the admin creates
- `signups`: slot requests, and if they were approved or rejected
- `notifications`: messages for each volunteer
- `sessions`: who is logged in, for up to 7 days

## One-time setup

1. Install [MongoDB Community Server](https://www.mongodb.com/try/download/community)
   and keep "Install MongoDB as a Service" checked. Compass only shows the
   data, it does not run the database.
2. Run `npm install` in both the `server` and `client` folders.
3. In the `server` folder, copy `.env.example` to a new file named `.env` and
   type your admin password after `ADMIN_PASSWORD=`. Put it in quotes if it
   has a `#` or a space. Each computer needs its own `.env`, because Git
   ignores it.

## Every time

Open two terminals:

```
cd server
npm start
```

```
cd client
npm run dev
```

To see the data, open Compass and connect to `mongodb://127.0.0.1:27017`.

To use another database, such as MongoDB Atlas, add a
`MONGODB_URI=` line to `.env`.
