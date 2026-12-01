# Assignment Tracker (INFR3120 Assignment 3)

A secure CRUD web app for tracking course assignments. It was built for INFR3120 Web and Scripting Programming at Ontario Tech University.

**Live site:** (https://assignment-3-zaco.onrender.com)
**GitHub repo:** https://github.com/afgzaki/Assignment-3

## Features
- Splash home page with a shared header and footer on every page
- Public directory page listing every assignment in the database
- Create, read, update and delete from the web interface
- Delete confirmation message before a record is removed
- Data stored in MongoDB Atlas using Mongoose
- Database credentials stored in a `.env` file, which is listed in `.gitignore` and never pushed to GitHub

## Tech stack
Node.js, Express, EJS, MongoDB Atlas, Mongoose, Bootstrap 5, Font Awesome, deployed on Render.

## Project structure
- `app.js` - Express setup, MongoDB connection, routes and error handling
- `config/db.js` - reads the connection string from the `.env` file
- `models/assignment.js` - Mongoose schema (course, title, dueDate, status, priority)
- `routes/` - `index.js` (home page) and `assignment.js` (CRUD routes)
- `views/` - EJS pages, with the shared header, nav and footer in `views/partials`
- `public/Content/app.css` - my own CSS

## Security
The MongoDB connection string is stored in `.env` (key `MONGODB_URI`). The file is listed in `.gitignore`, so it is not in the repository. On Render the same value is set as an environment variable.

## Third-party styles and own CSS
- Bootstrap 5 (third-party stylesheet): https://getbootstrap.com
- Font Awesome Free icons (third-party stylesheet): https://fontawesome.com
- `public/Content/app.css` is my own CSS.

## Sources and citations
- INFR3120 lecture code (class project): CRUD Part-1 (project structure, `config/db.js`, `models/book.js`, `routes/book.js` read route, the `mongoose.connect` block, partials and serving Bootstrap from `node_modules`), plus the MongoDB / Mongoose and Cloud Deployment slides.
- dotenv (loading `.env`): https://www.npmjs.com/package/dotenv
- Mongoose models (`findById`, `findByIdAndUpdate`, `findByIdAndDelete`): https://mongoosejs.com/docs/models.html
- Express generator, Express and EJS docs: https://expressjs.com/en/starter/generator.html and https://ejs.co
- Bootstrap 5 docs (navbar, table, card, forms): https://getbootstrap.com/docs/5.3/
- `window.confirm()` for the delete confirmation: https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm
- MongoDB Atlas setup: https://www.mongodb.com/docs/atlas/
- Render deployment: https://render.com/docs

## AI assistance
I used AI to help plan the project and explain the code. I reviewed, tested and deployed the project myself.

## Run locally
1. `npm install`
2. Create a `.env` file with `MONGODB_URI=your-atlas-connection-string`
3. `npm start`, then open http://localhost:3000

## Project plan
See `Project-Plan.docx` in this repository.