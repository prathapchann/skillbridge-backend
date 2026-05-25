# TODO

## Fix terminal error (MongoDB ECONNREFUSED)
- [ ] Confirm the MongoDB connection string and required network settings.
- [ ] Update `config/db.js` to fail with clear error messages when `MONGO_URI` is missing.
- [ ] Add a safe retry/backoff behavior (optional) so the server doesn’t instantly crash.
- [ ] Provide exact commands to clear the running nodemon process and restart.
- [ ] (If still failing) validate MongoDB Atlas IP access / SRV DNS resolution and credentials.

