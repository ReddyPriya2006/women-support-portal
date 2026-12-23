# Server setup

## Connect to MongoDB Atlas

1. Create an Atlas cluster and a database user.
2. In **Network Access**, allow the IP address of the machine running the server.
3. In the cluster's **Connect > Drivers** page, select Node.js and copy the connection string.
4. Copy `.env.example` to `.env` and replace the `MONGO_URI` value with your Atlas URI. Include a database name in the URI (the example uses `sheconnect`) and URL-encode any special characters in the database user's password.
5. Keep `.env` private; it is ignored by Git.

The server loads `server/.env` regardless of the directory used to launch it. It only starts listening after MongoDB connects successfully.

## Run the server

From this directory, run `npm install` once, then:

- `npm run dev` for development with automatic restarts.
- `npm start` for a normal server start.

The API listens on port `5000` by default. Set `PORT` in `.env` to override it.

## Login history

Successful admin and user sign-ins are stored in the `loginhistories` MongoDB collection. Admins can view the latest 100 entries at `/admin/login-history`; the API endpoint requires an admin token.
