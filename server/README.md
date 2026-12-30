# Server and database

Volunteer accounts are saved in MongoDB, in the `volunteers` collection of the
`ormoc_strays_oasis` database.

## One-time setup

1. Install [MongoDB Community Server](https://www.mongodb.com/try/download/community)
   and keep "Install MongoDB as a Service" checked. Compass only shows the
   data, it does not run the database.
2. Run `npm install` in both the `server` and `client` folders.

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

To see the accounts, open Compass and connect to `mongodb://127.0.0.1:27017`.

To use another database, such as MongoDB Atlas, set the `MONGODB_URI`
environment variable. Don't put its password in the code.
