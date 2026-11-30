// config/db.js - database settings.
// The connection string is read from the .env file so the username and password are never written in the code.
// dotenv source: https://www.npmjs.com/package/dotenv
require('dotenv').config();
module.exports = { "URI": process.env.MONGODB_URI };